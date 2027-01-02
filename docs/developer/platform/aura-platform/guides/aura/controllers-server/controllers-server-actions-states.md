---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be37852796499c3f7b2af4bd9018e1075dfefb2ecd98f80e8fe06a5198c9f688
title: Action States
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/controllers-server/controllers-server-actions-states.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-states.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f18ecf85f62a1197839eb963c6899ff9712b09b3426fc9ff131fbfc6b875093b
products:
  - Salesforce Platform
---

# Action States

Call a server-side controller action from a client-side controller. The action can have different states during processing.

The possible action states are:

**NEW:** The action was created but is not in progress yet

**RUNNING:** The action is in progress

**SUCCESS:** The action executed successfully

**ERROR:** The server returned an error

**INCOMPLETE:** The server didn’t return a response. The server might be down or the client might be offline. The framework guarantees that an action’s callback is always invoked as long as the component is valid. If the socket to the server is never successfully opened, or closes abruptly, or any other network error occurs, the XHR resolves and the callback is invoked with state equal to `INCOMPLETE`.

**ABORTED:** The action was aborted. This action state is deprecated. A callback for an aborted action is executed only if you explicitly add a handler for it.

**See Also**  


-   [Calling a Server-Side Action](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-call.md)

