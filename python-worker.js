/* Pyodide runs Python in this disposable worker; user code is not a security sandbox. */
try {
  importScripts("https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js");
  loadPyodide()
    .then((pyodide) => {
      postMessage({ ready: true });
      onmessage = (event) => {
        try {
          pyodide.globals.set("_payload", JSON.stringify(event.data));
          const result = pyodide.runPython(`
import json, io, contextlib, traceback, copy
payload = json.loads(_payload)
output = io.StringIO()
results = []
try:
    namespace = {'__name__': '__main__'}
    with contextlib.redirect_stdout(output), contextlib.redirect_stderr(output):
        exec(compile(payload['code'], 'solution.py', 'exec'), namespace)
        fn = namespace.get(payload['fn'])
        if payload['cases'] and not callable(fn):
            raise ValueError('Expected function ' + payload['fn'])
        for case in payload['cases']:
            try:
                args = copy.deepcopy(case['args'])
                before = copy.deepcopy(args)
                expected = case['expected']
                actual = fn(*args)
                mutated = any(args[i] != before[i] for i in payload['immutable_args'])
                if mutated:
                    results.append({'pass': False, 'error': 'An input that must remain unchanged was modified.'})
                else:
                    results.append({'pass': actual == expected and json.dumps(actual, sort_keys=True) == json.dumps(expected, sort_keys=True), 'actual': repr(actual), 'expected': repr(expected)})
            except Exception:
                results.append({'pass': False, 'error': traceback.format_exc()})
    answer = {'results': results, 'logs': output.getvalue()}
except Exception:
    answer = {'error': traceback.format_exc() + output.getvalue()}
json.dumps(answer)
`);
          postMessage(JSON.parse(result));
        } catch (error) {
          postMessage({ error: String(error) });
        }
      };
    })
    .catch((error) =>
      postMessage({ error: "Could not load Python: " + String(error) }),
    );
} catch (error) {
  postMessage({ error: "Could not load Python: " + String(error) });
}
