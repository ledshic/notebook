---
category: development
title: "Why put filter state in the URL?"
topic: "Frontend"
description: "On a list page, the URL is both a route and a snapshot of the filters. Saving them there means a refresh, a shared link, and the browser’s Back and Forward buttons all restore the same results."
order: 1
---

On a list page, the URL is both a route and a snapshot of the filters. Saving them there means a refresh, a shared link, and the browser’s Back and Forward buttons all restore the same results.

Two details are easy to miss: reset to page one when a filter changes, and restore the entire state from the URL on Back or Forward rather than merging it with the current filters. To test it, start on page two, change a filter, and press Back twice. That sequence reveals more than testing a single submission.
