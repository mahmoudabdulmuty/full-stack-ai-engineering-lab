# For loops — reference (Module 2, Lesson 2)

Source: DeepLearning.AI "Repeating tasks with for loops" (Andrew Ng).

## What a for loop is
A **statement** that repeats a block of code once for each item in a list — Python's answer to JS `for...of` / `.forEach()`. No callback, no braces, no method chain.

## Syntax
```python
for task in tasks:
    print_llm_response(f"Please complete this task: {task}")
```
- `for` — the keyword that starts the statement
- `task` — the loop variable, **your chosen name**; takes each item's value in turn
- `in` — the keyword before the list
- `tasks` — the list to walk
- `:` — ends the header line (forget it → `SyntaxError: expected ':'`)
- **4-space indent** — marks the body; **only indented lines repeat** (uneven indent → `IndentationError`)

Reads like English: *"for each task in tasks, print the LLM response for that task."*

## Loop variable mental model
- The variable holds the **VALUE**, not the index. No C-style `for (let i = 0; ...)` — `range()`/`enumerate()` come much later.
- In a full traversal of a nonempty list, the first pass binds `task` to `tasks[0]` and the last to the final item.
- **No loop scope.** The last assignment remains in the surrounding scope. An empty iterable makes no assignment. A previous binding survives. With no existing binding, reading the name at module level raises `NameError`. See the [Python for statement](https://docs.python.org/3/reference/compound_stmts.html#the-for-statement).

## Indentation is membership
```python
for flavor in ice_cream_flavors:
    prompt = f"Write a captivating description for {flavor}"
    print_llm_response(prompt)
```
Both indented lines run on each pass. Moving the print outside the loop uses only the last prompt for nonempty input. With empty input, the loop creates no prompt and an earlier value could be reused accidentally.

## Accumulator pattern (build a list with a loop)
```python
promotional_descriptions = []            # start empty
for flavor in ice_cream_flavors:
    prompt = f"Write a captivating description for {flavor}"   # the question
    response = get_llm_response(prompt)  # the ANSWER
    promotional_descriptions.append(response)                  # store the answer
```
- prompt = what you ask; response = what comes back; the list holds **answers**, not questions.
- `len(list)` after the loop == `len(source list)`. Measure, don't guess.

## Scope
- Python has module scope (≈ global) and function scope. **No block scope** — `for`/`if`/`while` never create one.
- Check whether the assignment actually ran, especially with empty input or conditional branches.

## JS → Python
| JS | Python |
|----|--------|
| `arr.forEach(x => ...)` | `for x in arr:` |
| `for (const x of arr) { }` | `for x in arr:` |
| `const out = []; out.push(x)` | `out = []; out.append(x)` |
| C-style `for (let i = 0; ...)` | doesn't exist directly (later: `range()`) |

## Common errors
- Missing `:` → `SyntaxError: expected ':'`
- Missing / uneven indent → `IndentationError: expected an indented block`
- Storing the prompt instead of the response → runs clean, silently wrong

## Course helper recap (used with loops)
```python
print_llm_response(f"Please complete this task: {task}")   # prints, returns None
response = get_llm_response(prompt)                        # returns the string — store it
```
