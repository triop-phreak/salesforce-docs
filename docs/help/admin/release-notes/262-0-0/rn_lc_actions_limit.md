---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e20c5bb3b55a8fca12568a55d5ab0368a1eca6d16529528d79258fd477cf02ea
title: Enforced Maximum Number of Actions in a Boxcar Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_lc_actions_limit.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_actions_limit.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34b740861307fb5ac0d60ddaea99080f45070fa0f705a97f1af36b2317954d59
description: The maximum number of Aura actions allowed within a single boxcar (XHR) request is 250. This limit was first announced in Summer ’23, but was not actively enforced.
products:
  - Cross Cloud
release: "262"
---
# Enforced Maximum Number of Actions in a Boxcar Request

The maximum number of Aura actions allowed within a single boxcar (XHR) request is 250. This limit was first announced in Summer ’23, but was not actively enforced.

**Where:** This change applies to Lightning Experience in Essentials, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**How:** If a request exceeds 250 actions per request, the server returns an HTTP 413 response and rejects the request with an AuraClientInputException. To reduce the number of Aura actions per request, split large requests into multiple smaller requests below the limit. You can also defer or lazy load non-critical components. Alternatively, consolidate server calls to avoid redundant actions.