# AI Python Glossary

The canonical vocabulary for this teaching workspace. A term enters the glossary only once the learner has demonstrated they can use it correctly.

## Core data

**Variable**:
A name bound to a value. Reassignable like `let` in JS — there is no `const`; Python relies on convention and discipline instead.
_Avoid_: const, let

**String (str)**:
A sequence of characters, written with single, double, or triple quotes. Triple quotes span multiple lines.
_Avoid_: text (JS), char array

**Integer (int)**:
A whole number without a decimal point.

**Float (float)**:
A number with a fractional part. `{value:.2f}` in an f-string formats a float to two decimals.

**Boolean (bool)**:
`True` or `False` — note the capital letters, unlike JS `true`/`false`.

**F-string**:
`f"text {variable}"` — a template string that interpolates values at runtime. The `f` prefix is mandatory.
_Avoid_: template literal (that's JS), concat with `+`

**List**:
An ordered collection of values in square brackets `[...]`, comma-separated, zero-indexed. JS array's twin, but the methods differ: `append()` (no push), `remove()` by value (no splice). `append()` and `remove()` return `None`; `pop()` mutates the list and returns the removed item.
_Avoid_: array, push, splice

**For loop**:
`for item in collection:` assigns each element's **value** to `item` in turn. Only indented lines repeat. The loop creates no separate scope, so the last assignment survives. An empty loop makes no assignment. A new name stays undefined and an existing name keeps its value.
_Avoid_: forEach (a JS method — not on Python lists), C-style `for (let i...)`, braces

**Dictionary (dict)**:
An insertion-ordered collection of key–value pairs in curly braces `{ "key": value }`. Keys are unique and values can be any type. Use `d["key"]` for a string key. `d[0]` looks up the integer key `0`, regardless of position. A missing key raises `KeyError` with square brackets. Use `d.get("key")` for a default of `None` or `d.get("key", default)` to choose your own.

**Boolean (bool) — comparisons**:
Comparisons can produce `True` or `False`. For example, `"5" == 5` is `False`, while `5 == 5.0` is `True`. Ordering incompatible values such as `"5" < 5` raises `TypeError`. Strings compare case-sensitively, character by character.
_Avoid_: `===`, loose-equality thinking

**Logical operators**:
Words, not symbols: `and` (JS `&&`), `or` (JS `||`), `not` (JS `!`). Prefer `a != b` over `not a == b`.
_Avoid_: `&&`, `||`, `!`

**if / else (conditional)**:
`if condition:` runs an indented block only when the condition is True; `else:` aligned with its `if` runs otherwise. No parentheses around conditions, no braces — colon + indentation is membership. Assignment is a statement in Python and cannot appear inside expressions/calls (JS's silent `if (x = 5)` bug is impossible).
_Avoid_: ternary `? :` at this stage, parens around condition

## Code structure

**Function**:
Reusable named block of instructions, defined with `def name(params):` and an indented body. Returns a value with `return`.
_Avoid_: method (unless on an object), arrow function

**Return**:
Sends a value back to the caller silently. A function with no `return` returns `None`.
_Avoid_: console.logging as a return

**None**:
Python's null — returned implicitly by functions with no `return`. Not `undefined`.

**Tuple**:
An immutable ordered collection; `return a, b` packs two values into a tuple.
_Avoid_: array (JS), pair only

**Comment**:
Text after `#` that Python ignores. The equivalent of `//` in JS.

**Import**:
`import module` vs `from module import func` — pulls in code from other files/packages. No `{}` needed, no `export` keyword.
_Avoid_: destructuring (that's JS), require

**File handle**:
The object returned by `open(...)`. Its mode controls allowed operations: a handle opened with `"r"` can read; one opened with `"w"` can write. After `.close()`, that handle cannot be used again; reopen the path to get a fresh handle.

**Read/write modes (`"r"` / `"w"`)**:
`"r"` opens existing content for reading. `"w"` creates a missing file or truncates an existing file before writing, so old content is discarded. Write → close → reopen in read mode → read is the demonstrated verification sequence.

**CSV (comma-separated values)**:
A plain-text representation of table-like data. Each line is a row and commas separate columns, such as `Restaurant,Dish`.

**`csv.DictReader`**:
A CSV reader that uses the header row as dictionary keys and yields one dictionary for each later row. Pass it an open file handle so iteration receives complete lines; passing `f.read()` gives one string whose normal iteration is character by character. Consume the reader while its file is open.

**Context manager (`with`)**:
A resource-lifecycle block such as `with open(path, "r") as file:`. The file remains open inside the indented block and closes automatically when the block ends, including when an exception occurs. Ordinary lists and dictionaries already collected from the file remain usable afterward.

**Dynamic typing**:
A name can refer to a different type on reassignment, like JS `let`. Python raises `TypeError` for `"1" + 1` because string concatenation requires another string.

## LLM helpers (course-specific)

**The AI loop**:
question (prompt) → `get_llm_response` → STORE the response → use it. The atom of every AI application — it scales all the way up: function calling (model returns a tool call you store and execute), agents (loops of the atom), RAG (retrieved docs stored into the prompt).
_Avoid_: printing when you need to store; storing prompts instead of responses; passing a RESPONSE back into print_llm_response (real course: that's a SECOND LLM call, not a display)

**get_llm_response(prompt)**:
Sends the prompt to an LLM and RETURNS the response as a string — store it and reuse it.
_Avoid_: print_llm_response when you need the value later

**print_llm_response(prompt)**:
Sends the prompt to an LLM, prints the response to screen, returns `None`.
_Avoid_: using it when the response must be stored

**Stub**:
A small fake replacement with the same callable interface as a real dependency. The local `get_llm_response(prompt)` stub echoes the prompt, so it verifies Python data flow but does not prove that an LLM can understand the text, extract fields, or format valid CSV.
