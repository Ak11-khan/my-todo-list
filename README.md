# My To-Do List

[![Tests](https://github.com/Ak11-khan/my-todo-list/actions/workflows/tests.yml/badge.svg)](https://github.com/Ak11-khan/my-todo-list/actions/workflows/tests.yml)

A small to-do list built with plain HTML, CSS and JavaScript. No frameworks and no build step.

![To-do app screenshot](screenshot.png)

## Features

- Add a task (press Enter or click **Add**)
- Tick a task to mark it done
- Delete a task with **×**
- Filter: **All**, **To do**, **Done**
- See how many tasks are left
- **Clear done** removes finished tasks
- Tasks are saved in the browser (localStorage), so they stay after a refresh

## Run it

Download the files and open `index.html` in your browser. That's it.

## Files

| File | What it does |
|---|---|
| `index.html` | The page layout |
| `style.css` | Colors, spacing and layout |
| `app.js` | Adding, ticking, deleting, filtering and saving tasks |

## What I practiced

- Working with the DOM (`createElement`, `addEventListener`)
- Keeping data in an array and redrawing the list from it
- Saving data with `localStorage` and `JSON`
- Using `textContent` so user input can't inject HTML
