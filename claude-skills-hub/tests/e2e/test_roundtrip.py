import pytest
import subprocess
import os
import httpx
import time
from threading import Thread
import uvicorn

@pytest.fixture(scope="module")
def api_server():
    # Run the server in a thread
    def run():
        uvicorn.run("apps.api.main:app", host="127.0.0.1", port=8000, log_level="error")
    
    thread = Thread(target=run, daemon=True)
    thread.start()
    
    # wait for server to start
    for _ in range(10):
        try:
            httpx.get("http://127.0.0.1:8000/health")
            break
        except:
            time.sleep(0.5)
            
    yield
    # Thread will be killed when pytest exits

def test_publish_roundtrip(api_server):
    # 1. Run cskill publish on the fixture
    cwd = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
    cli_bin = os.path.join(cwd, "packages", "cli", "bin", "cskill")
    fixture_dir = os.path.join(cwd, "tests", "fixtures", "good-skill")
    
    print("Running CLI publish...")
    # NOTE: Since this is node, and we are using standard fetch (Node 18+), it should just work.
    result = subprocess.run(
        ["node", cli_bin, "publish", fixture_dir],
        cwd=cwd,
        capture_output=True,
        text=True
    )
    
    print(f"Stdout: {result.stdout}")
    print(f"Stderr: {result.stderr}")
    
    assert result.returncode == 0
    assert "Successfully published!" in result.stdout
    assert "invoice-parser" in result.stdout or "Hash:" in result.stdout
