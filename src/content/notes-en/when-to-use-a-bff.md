---
category: development
title: "When is a BFF worth adding?"
topic: "Full-stack"
description: "If all you need is to forward requests under a different domain, a separate layer may not be worth it. A better reason to add a backend for frontend (BFF) is to let the page make one request while the BFF combines downstream responses and handles timeouts and partial failures."
order: 2
---

If all you need is to forward requests under a different domain, a separate layer may not be worth it. A better reason to add a backend for frontend (BFF) is to let the page make one request while the BFF combines downstream responses and handles timeouts and partial failures.

Start with one page that actually depends on several services. Decide which fields can be missing before choosing whether to request in parallel, return partial data, or let the frontend handle the failure.
