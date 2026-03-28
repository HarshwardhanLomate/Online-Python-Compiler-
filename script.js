let pyodide;

async function loadPyodideAndPackages() {
    pyodide = await loadPyodide();
    console.log("Pyodide loaded");
}

loadPyodideAndPackages();

async function runCode() {
    const code = document.getElementById("code").value;
    const output = document.getElementById("output");

    if (!pyodide) {
        output.textContent = "Loading Python...";
        return;
    }

    output.textContent = "Running...";

    try {
        // Set user code in a Python variable
        pyodide.globals.set("user_code", code);

        // Capture stdout and execute
        let result = await pyodide.runPythonAsync(`
import sys
from io import StringIO

_stdout = sys.stdout
sys.stdout = StringIO()

try:
    exec(user_code)
    output = sys.stdout.getvalue()
except Exception as e:
    output = str(e)

sys.stdout = _stdout
output
        `);

        output.textContent = result;

    } catch (err) {
        output.textContent = err;
    }
}