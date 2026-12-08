# Module 3 Cold Check — Supplier Review — Guided

Closed 2026-12-02. Practice script: `practice/cold_m3_supplier_review.py`.

- **Code:** Learner wrote reusable CSV and detail readers, filtered open suppliers with an integer score of at least 75, built prompts, called a local echo function once per selected row, and stored responses under dynamic IDs. A separate loop assembled the report before writing, reopening, and printing it. The tutor ran the script from the lab root using the project Python and inspected the execution state and saved report.
- **Predictions:** All four matched the run. The selected IDs and response keys were S-410 then S-412. The report had two sections, its file existed before and after, and the printed text matched the saved text apart from the newline added by `print()`.
- **Explanation:** The learner correctly described accumulation with `+=`. The notes conflated CSV parsing with reading detail text. In a changed-context question about a player-stats loader, the first answer assumed the caller stopped at the function's return. After one hint, the learner identified the closed-file error and said to materialize the reader inside the `with` block. Echo behavior was verified in execution, and the debrief did not independently explain the provider boundary.
- **Assistance:** The tutor guided the implementation in small steps, including reader input and materialization, field conversion, dynamic keys, report accumulation, and write placement. This is Guided integration evidence. CSV lifetime remains queued for a spaced recheck.
