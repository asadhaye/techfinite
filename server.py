#!/usr/bin/env python3
"""
Techfinite MVP Development Server
Simple HTTP server for local development
"""

import http.server
import socketserver
import os
import sys
from pathlib import Path

class TechfiniteHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    """A custom HTTP request handler for the Techfinite MVP development server.

    This handler extends the standard SimpleHTTPRequestHandler with Cross-Origin
    Resource Sharing (CORS) support to allow for modern web development practices.
    It also provides a custom logging format for clearer console output.
    """
    
    def end_headers(self):
        """Sends the headers for the response.

        This method adds CORS headers to every response, which is essential for
        local development when assets or APIs are served from the same machine
        but on different ports.
        """
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', '*')
        super().end_headers()
    
    def do_GET(self):
        """Handles GET requests.

        If the request is for the root path ('/'), it serves 'index.html'.
        Otherwise, it falls back to the default behavior of serving static files.
        """
        if self.path == '/':
            self.path = '/index.html'
        
        super().do_GET()
    
    def log_message(self, format, *args):
        """Logs a message to the console.

        This method overrides the default logging format to provide a more
        visually distinct and informative output, prefixed with '[Techfinite MVP]'.

        Args:
            format (str): The format string for the log message.
            *args: The arguments to be formatted into the log message.
        """
        print(f"\033[94m[Techfinite MVP]\033[0m {self.address_string()} - {format % args}")

def run_server(port=8000):
    """Initializes and runs the Techfinite development server.

    This function sets up a TCP server with the custom request handler and
    serves the application indefinitely. It also includes error handling for
    common issues like the port being already in use.

    Args:
        port (int, optional): The port on which to run the server.
                              Defaults to 8000.
    """
    
    # Change to the directory containing this script
    os.chdir(Path(__file__).parent)
    
    try:
        with socketserver.TCPServer(("", port), TechfiniteHTTPRequestHandler) as httpd:
            print(f"\n\033[92m✓ Techfinite MVP Server Started\033[0m")
            print(f"\033[94m➤ Local: \033[0m http://localhost:{port}")
            print(f"\033[94m➤ Network: \033[0m http://0.0.0.0:{port}")
            print(f"\033[93m\n🚀 Ready to showcase Techfinite's technology solutions!\033[0m")
            print(f"\033[90mPress Ctrl+C to stop the server\033[0m\n")
            
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print(f"\n\033[91m✕ Server stopped\033[0m")
        sys.exit(0)
    except OSError as e:
        if e.errno == 48:  # Address already in use
            print(f"\033[91m✗ Port {port} is already in use. Try a different port:\033[0m")
            print(f"\033[94mpython3 server.py {port + 1}\033[0m")
        else:
            print(f"\033[91m✗ Error starting server: {e}\033[0m")
        sys.exit(1)

if __name__ == "__main__":
    # Get port from command line argument or use default
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    run_server(port)