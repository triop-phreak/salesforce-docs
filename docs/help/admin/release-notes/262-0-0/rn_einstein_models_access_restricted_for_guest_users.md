---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd79b5377b7395666562534a9dc14f4106249ee75b0ea39980cbe2936bc65100
title: Einstein Models API Access Restricted for Experience Cloud Guest Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_einstein_models_access_restricted_for_guest_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_access_restricted_for_guest_users.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b5d5800706a7f5e80b6e8ca108806ac3c7c7d89eb43e9244335d235b6fef0f7
description: Unauthenticated Experience Cloud guest users can no longer access the Einstein Models API. Requests from these users now return an HTTP 403 response.
products:
  - Cross Cloud
release: "262"
---
# Einstein Models API Access Restricted for Experience Cloud Guest Users

Unauthenticated Experience Cloud guest users can no longer access the Einstein Models API. Requests from these users now return an HTTP 403 response.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Foundations or Agentforce 1 editions.

**When:** This change is available starting the week of August 24, 2026.

**Who:** This change affects unauthenticated guest users on public Experience Cloud sites that access the Einstein Models API. Authenticated and licensed user access to Einstein and Agentforce isn’t affected.

**How:** No customer action is required. This change is applied automatically. Requests from unauthenticated Experience Cloud guest users now return an HTTP 403 response.

#### See Also

- [_Salesforce Help_: Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US)
- [_Agentforce Developer Guide_: Supported Models](https://developer.salesforce.com/docs/einstein/genai/guide/supported-models.html)