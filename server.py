"""
Rock Paper Scissors Game - Simple HTTP Server
Run this file and open the displayed URL in your browser to play!
"""

import http.server
import socketserver
import socket
import webbrowser
import os

PORT = 8080


def get_local_ip():
    """Get the local IP address for network access."""
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"


def main():
    # Change to the directory where the script is located
    os.chdir(os.path.dirname(os.path.abspath(__file__)))

    Handler = http.server.SimpleHTTPRequestHandler

    try:
        with socketserver.TCPServer(("", PORT), Handler) as httpd:
            local_ip = get_local_ip()
            local_url = f"http://127.0.0.1:{PORT}"
            network_url = f"http://{local_ip}:{PORT}"

            print("\n" + "=" * 55)
            print("   ROCK PAPER SCISSORS GAME - SERVER RUNNING")
            print("=" * 55)
            print(f"\n   Local URL:   {local_url}")
            print(f"   Network URL: {network_url}")
            print("\n   Click or copy the URL above to open the game!")
            print("   Press Ctrl+C to stop the server.\n")
            print("=" * 55 + "\n")

            # Try to open browser automatically (optional - user can click URL)
            try:
                webbrowser.open(local_url)
            except Exception:
                pass

            httpd.serve_forever()
    except OSError as e:
        if "WinError 10048" in str(e) or "address already in use" in str(e).lower():
            print(f"\nPort {PORT} is already in use. Try a different port.")
            print("Edit server.py and change PORT to another number like 8888\n")
        else:
            raise


if __name__ == "__main__":
    main()
