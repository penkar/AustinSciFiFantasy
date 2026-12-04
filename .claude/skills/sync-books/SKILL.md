---
name: sync-books
description: Sync the book club data files. Adds missing or wrong Goodreads links in src/assets/books.ts and src/assets/suggestedBooks.ts, and marks the newest book in books.ts as `selected: true` in the most recent suggestion group. Use after adding a new book or a new suggestion group, or when asked to fill in Goodreads links or mark the selected suggestion.
---

# Sync books

Two data files:
- `src/assets/books.ts`: `booksList`, **newest first**. Each entry has `number`, `title`, `goodreads`, `firstName`, `lastName`, and optionally `middleName`.
- `src/assets/suggestedBooks.ts`: `SuggestedBooks`, **newest group first**. Each group has `date`, `index`, and `books[]`. Each book has `title`, `author`, `goodreads`, `suggestor`, and optionally `selected`.

How the files line up: the suggestion group with `index: N` produces the book with `number: N+1` (for example, group 204 → book 205).

## Step 1: Fill in Goodreads links

1. Find every entry in both files whose `goodreads` value meets any of these:
   - the field is missing, or set to `''`
   - it isn't a `https://www.goodreads.com/book/show/...` URL. Author pages (`/author/show/`), series pages, and search URLs all count as wrong.
2. For each one, use WebSearch with `"<title>" <author> goodreads`. Take the `goodreads.com/book/show/<id>...` result whose author matches. Pick the main edition of the book, not a study guide or box set.
3. If you can't find a confident match, leave the entry unchanged and add it to the report.
4. Change only that value, and match the file's existing style:
   - single quotes
   - a trailing comma
   - if `goodreads: '<url>',` would push the line past about 80 characters in `suggestedBooks.ts`, put the URL on its own line, indented, after `goodreads:` (Prettier style, as other entries already do)
5. Leave every existing valid link alone.

## Step 2: Mark the selected suggestion (most recent group only)

1. The newest book is the **first** entry in `booksList`.
2. The most recent suggestion group is the **first** entry in `SuggestedBooks`.
3. If any book in that group already has `selected: true`, make no change.
4. Otherwise, fuzzy-match the newest book against each book in the group:
   - Normalize titles: lowercase, drop a leading "the"/"a"/"an", strip punctuation, and collapse whitespace. Treat small misspellings as a match (e.g. "Calahan" ≈ "Callahan").
   - The book's `lastName` must appear in the suggestion's `author`.
5. With exactly one confident match, add `selected: true,` as the last property of that book object.
6. With no match, or more than one possible match, make no change and explain why in the report.
7. **Never** add or remove `selected` in any older group.

## Step 3: Check and report

1. Run `npx tsc --noEmit` and confirm both files still type-check. Fix anything you broke.
2. Report briefly:
   - each link added or replaced (file, title, new URL)
   - the selected tag that was set, or why none was
   - any entry that needs a manual look
