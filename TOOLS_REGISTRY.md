# Built-in Tools Registry

This document lists the built-in tools available to the coding agent, with short descriptions, the expected behavior ("it should do what"), and a single example user-AI prompt.

---

- **Tool name:** `apply_patch`
  - **Use and purpose:** Apply a V4A patch/diff to edit files in the workspace.
  - **It should do what:** Apply precise file edits using the special V4A diff format.
  - **Example user AI prompt:** "Apply a patch that updates `src/extension.ts` to export a `deactivate()` function." 

- **Tool name:** `create_directory`
  - **Use and purpose:** Recursively create directories (mkdir -p behavior).
  - **It should do what:** Ensure the given directory path exists, creating parents as needed.
  - **Example user AI prompt:** "Create a new folder `src/utils/helpers` for helper modules." 

- **Tool name:** `create_file`
  - **Use and purpose:** Create a new file with specified content in the workspace.
  - **It should do what:** Write the provided content to a new file path; fail if file already exists.
  - **Example user AI prompt:** "Create `README.md` with a short usage section for the project." 

- **Tool name:** `create_new_jupyter_notebook`
  - **Use and purpose:** Generate a new Jupyter notebook from a clear query/prompt.
  - **It should do what:** Produce a runnable .ipynb with cells that match the request.
  - **Example user AI prompt:** "Create a notebook demonstrating numpy array operations and plots." 

- **Tool name:** `create_new_workspace`
  - **Use and purpose:** Scaffold a complete project workspace for a specified project type.
  - **It should do what:** Create a new, runnable project structure with config, manifest, and boilerplate.
  - **Example user AI prompt:** "Scaffold a new TypeScript Node CLI project with tsconfig, package.json, and a sample command." 

- **Tool name:** `fetch_webpage`
  - **Use and purpose:** Fetch main content from a web page for summarization or analysis.
  - **It should do what:** Return the primary article/body text and metadata from the given URL.
  - **Example user AI prompt:** "Fetch and summarize the main content from https://example.com/blog/post." 

- **Tool name:** `file_search`
  - **Use and purpose:** Search workspace for files matching a glob pattern and return paths.
  - **It should do what:** Return matching file paths quickly using glob patterns.
  - **Example user AI prompt:** "Find all `.ts` files under `src/**` and list their paths." 

- **Tool name:** `grep_search`
  - **Use and purpose:** Fast text or regex search across workspace files (returns matches and locations).
  - **It should do what:** Locate text/regex occurrences across files, optionally filtered by file globs.
  - **Example user AI prompt:** "Search for the string `registerCommand` across the `src` folder." 

- **Tool name:** `get_changed_files`
  - **Use and purpose:** Show git-changed files (staged, unstaged, merge-conflicts) in the repo.
  - **It should do what:** Return lists of changed files by requested git state.
  - **Example user AI prompt:** "List all unstaged files in the current git repository." 

- **Tool name:** `get_codestudio_api`
  - **Use and purpose:** Retrieve Code Studio API documentation and references.
  - **It should do what:** Return authoritative docs/snippets for requested Code Studio APIs.
  - **Example user AI prompt:** "Show the Code Studio API reference for creating tasks programmatically." 

- **Tool name:** `ui_builder`
  - **Use and purpose:** Special two-step Syncfusion UI builder tool (platformInfo → context) for generating UI context and metadata.
  - **It should do what:** First return available components/themes (`platformInfo`), then generate platform-specific UI context (`context`).
  - **Example user AI prompt:** "Use `ui_builder` to get Syncfusion components available for React, then generate a dashboard layout." 

- **Tool name:** `get_project_setup_info`
  - **Use and purpose:** Provide comprehensive setup steps for project scaffolding by project type.
  - **It should do what:** Return a step-by-step setup plan and checklist for the requested project type.
  - **Example user AI prompt:** "Return setup steps for a `python-project` workspace with testing and linting." 

- **Tool name:** `get_search_view_results`
  - **Use and purpose:** Return the search view results from the editor UI.
  - **It should do what:** Provide the current search panel results as shown in the editor.
  - **Example user AI prompt:** "Retrieve the current search view results for the query `TODO`." 

- **Tool name:** `install_extension`
  - **Use and purpose:** Install a VS Code extension into the Code Studio environment.
  - **It should do what:** Install the requested extension ID and report success or failure.
  - **Example user AI prompt:** "Install the `ms-python.python` extension into the workspace." 

- **Tool name:** `create_and_run_task`
  - **Use and purpose:** Create a `tasks.json` task and run it (useful for builds or watchers).
  - **It should do what:** Add or update a workspace task and launch the task runner.
  - **Example user AI prompt:** "Create a `build` shell task that runs `npm run build` and run it." 

- **Tool name:** `get_task_output`
  - **Use and purpose:** Fetch output from a previously run task by task ID and workspace.
  - **It should do what:** Return the captured stdout/stderr logs for the specified task run.
  - **Example user AI prompt:** "Get the output from task ID `build-watch` in the workspace." 

- **Tool name:** `get_terminal_output`
  - **Use and purpose:** Retrieve the output of a terminal command previously started with `run_in_terminal`.
  - **It should do what:** Return the terminal buffer content or recent output for the terminal ID.
  - **Example user AI prompt:** "Get the output of the terminal session that started the dev server." 

- **Tool name:** `list_dir`
  - **Use and purpose:** List files and directories for a given absolute path.
  - **It should do what:** Return child names in the target directory and indicate which are directories.
  - **Example user AI prompt:** "List the contents of `/Users/Jose/Documents/Vinoth/vscodeextension/src`." 

- **Tool name:** `open_simple_browser`
  - **Use and purpose:** Open a URL inside the editor's Simple Browser preview.
  - **It should do what:** Display the provided HTTP/HTTPS URL in the editor’s embedded browser.
  - **Example user AI prompt:** "Open `http://localhost:3000` in the simple browser." 

- **Tool name:** `read_file`
  - **Use and purpose:** Read the contents of a file with optional offset/limit for large files.
  - **It should do what:** Return the file’s text (truncated at tool limits) starting at `offset` if provided.
  - **Example user AI prompt:** "Read the first 200 lines of `src/extension.ts`." 

- **Tool name:** `replace_string_in_file`
  - **Use and purpose:** Replace an exact literal string in a file with a new string (single occurrence by default).
  - **It should do what:** Find the exact oldString (with surrounding context) and replace it atomically.
  - **Example user AI prompt:** "Replace the TODO comment block in `src/extension.ts` with the new implementation snippet." 

- **Tool name:** `codestudio_getNotebookSummary`
  - **Use and purpose:** Return metadata and a short summary of cells inside a Jupyter notebook file.
  - **It should do what:** List cell ids, types, line ranges, and execution outputs for the notebook.
  - **Example user AI prompt:** "Show a summary of cells for `notebooks/demo.ipynb`." 

- **Tool name:** `edit_notebook_file`
  - **Use and purpose:** Insert, edit, or delete cells inside an existing notebook file.
  - **It should do what:** Modify the notebook structure by adding/removing/editing the specified cell(s).
  - **Example user AI prompt:** "Insert a new Python code cell at the top of `analysis.ipynb` that imports numpy." 

- **Tool name:** `run_in_terminal`
  - **Use and purpose:** Run shell commands in a persistent zsh terminal session (supports background processes).
  - **It should do what:** Execute the command and optionally keep the process running in a reusable terminal.
  - **Example user AI prompt:** "Run `npm run watch` in a background terminal and return the terminal ID." 

- **Tool name:** `run_vscode_command`
  - **Use and purpose:** Execute a VS Code command by its command ID (extension host commands, UI commands).
  - **It should do what:** Invoke the editor command and return its synchronous result if any.
  - **Example user AI prompt:** "Run the command `workbench.action.openSettings` to open settings." 

- **Tool name:** `run_task`
  - **Use and purpose:** Run an existing VS Code task by workspace folder and task ID.
  - **It should do what:** Locate and execute the configured task entry and return run info.
  - **Example user AI prompt:** "Run the task with id `watch` in the workspace `/Users/Jose/Documents/Vinoth/vscodeextension`." 

- **Tool name:** `list_code_usages`
  - **Use and purpose:** Find usages/references/definitions of a symbol across the repository.
  - **It should do what:** Return locations where the symbol appears and known definitions.
  - **Example user AI prompt:** "Find all usages of `activate` in the `src` folder." 

- **Tool name:** `semantic_search`
  - **Use and purpose:** Natural-language search across the codebase for relevant code snippets or docs.
  - **It should do what:** Return semantically relevant file snippets and paths matching the query.
  - **Example user AI prompt:** "Find examples of middleware setup in this repository using semantic search." 

- **Tool name:** `get_errors`
  - **Use and purpose:** Retrieve compile and lint errors for specific files or entire workspace.
  - **It should do what:** Return diagnostics and error messages for the provided file paths or all files.
  - **Example user AI prompt:** "Show TypeScript compile errors across the project." 

- **Tool name:** `test_failure`
  - **Use and purpose:** Tool returning test failure information to help debug failing tests.
  - **It should do what:** Provide failing test names, stack traces, and context for failures.
  - **Example user AI prompt:** "Show the latest test failures from the test runner." 

- **Tool name:** `mcp_sequential_th_sequentialthinking`
  - **Use and purpose:** Structured multi-step thinking/analysis tool for internal reasoning steps.
  - **It should do what:** Accept and record sequential thought steps used for complex problem solving.
  - **Example user AI prompt:** "Use the sequential thinking tool to outline steps for refactoring the build system." 

- **Tool name:** `runSubagent`
  - **Use and purpose:** Launch an autonomous subagent to perform detailed multi-step research or code tasks.
  - **It should do what:** Execute an autonomous agent with a detailed prompt and return a final report.
  - **Example user AI prompt:** "Run a subagent to search the repo for security issues and return a remediation plan." 

- **Tool name:** `terminal_last_command`
  - **Use and purpose:** Get the last command run in the active terminal session.
  - **It should do what:** Return the exact last executed command string for the active terminal.
  - **Example user AI prompt:** "What was the last command run in the active terminal?" 

- **Tool name:** `terminal_selection`
  - **Use and purpose:** Retrieve the current selection from the active terminal buffer.
  - **It should do what:** Return the user-selected text from the terminal if any.
  - **Example user AI prompt:** "Fetch the currently highlighted text in the terminal buffer." 

- **Tool name:** `manage_todo_list`
  - **Use and purpose:** Read or write a persistent todo list used to plan and track steps.
  - **It should do what:** Return or replace the entire tracked todo list; supports statuses and ids.
  - **Example user AI prompt:** "Create a todo with steps to add a new feature and mark the first as in-progress." 

- **Tool name:** `multi_tool_use.parallel`
  - **Use and purpose:** Wrapper to run multiple `functions.*` tools in parallel (for independent tasks).
  - **It should do what:** Execute multiple allowed function tools concurrently and return combined results.
  - **Example user AI prompt:** "Run `file_search` and `get_errors` in parallel for the `src` directory." 

---

## Missing / Alias Entries (user terms → actual tools)

- **User term:** `search extension miss`
  - **Maps to tool(s):** `get_search_view_results`, `file_search`, `grep_search`, `install_extension`
  - **Use and purpose:** Covers searching the editor search view, searching files by glob/regex, and extension install checks.
  - **It should do what:** Use `get_search_view_results` to retrieve editor search panel results, `file_search`/`grep_search` to find files/text, and `install_extension` to add missing extensions.
  - **Example user AI prompt:** "Check the search view for `TODO` and install `ms-python.python` if missing." 

- **User term:** `edit files` (umbrella)
  - **Maps to tool(s):** `apply_patch`, `replace_string_in_file`, `create_file`, `create_directory`
  - **Use and purpose:** Edit or create files and directories in the workspace.
  - **It should do what:** Make atomic edits with `apply_patch`, perform single-string replacements with `replace_string_in_file`, and create new files/dirs with `create_file`/`create_directory`.
  - **Example user AI prompt:** "Apply a patch that updates `src/extension.ts` and create `src/new.ts`." 

- **User term:** `run notebook cell` / `run_notebook_cell`
  - **Maps to tool(s):** `run_notebook_cell`, `codestudio_getNotebookSummary`
  - **Use and purpose:** Execute a specific code cell in a Jupyter notebook and inspect results/outputs.
  - **It should do what:** Run the requested notebook cell and return execution output and any new state; use `codestudio_getNotebookSummary` to list and read existing cell outputs.
  - **Example user AI prompt:** "Run cell 2 in `notebooks/demo.ipynb` and return its stdout and outputs." 

- **User term:** `runtests` / `run tests`
  - **Maps to tool(s):** `run_task`, `run_in_terminal`, `create_and_run_task`
  - **Use and purpose:** Execute the project's test suite via existing tasks or direct terminal commands.
  - **It should do what:** Prefer `run_task` to run a configured VS Code task (e.g., `test`); use `run_in_terminal` to run ad-hoc test commands and `create_and_run_task` to create+run a task if missing.
  - **Example user AI prompt:** "Run the `test` task in the workspace and return the test output." 

- **User term:** `problems` (VS Code Problems pane)
  - **Maps to tool(s):** `get_errors`
  - **Use and purpose:** Retrieve compile/lint/diagnostic problems shown in the Problems pane.
  - **It should do what:** Return diagnostics for specified files or the whole workspace, matching entry in the Problems view.
  - **Example user AI prompt:** "Show TypeScript and ESLint problems across the `src` folder." 

- **User term:** `readnotebookcelloutput` / `read notebook cell output`
  - **Maps to tool(s):** `codestudio_getNotebookSummary`, `run_notebook_cell`
  - **Use and purpose:** Read existing outputs for notebook cells or run a cell and return fresh outputs.
  - **It should do what:** Use `codestudio_getNotebookSummary` to list cell outputs and `run_notebook_cell` to execute a cell and capture its output.
  - **Example user AI prompt:** "Return the output of cell 3 from `notebooks/analysis.ipynb`." 

If you'd like, I can (a) add short categories or tags to group similar tools, or (b) generate a condensed cheatsheet with only the most-used tools. Tell me which you prefer.

--

- **Tool name:** `codestudio_searchExtensions_internal` (user-friendly: `search extension`)
  - **Use and purpose:** Search the Code Studio / VS Code Extensions Marketplace for extensions by keywords or IDs.
  - **It should do what:** Query the extensions marketplace using keywords or IDs and return matching extension metadata (name, id, description, publisher, and relevance). Useful to discover or validate extensions programmatically.
  - **Example user AI prompt:** "Search the extensions marketplace for `python` and return top matching extension IDs and descriptions." 