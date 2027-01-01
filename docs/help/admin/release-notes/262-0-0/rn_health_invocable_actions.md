---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c937a220618d7f818bc6f4dcb68d420a2d4991f39cdbb6bef07bbc505e68b61
title: New and Changed Invocable Actions in Agentforce Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_health_invocable_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_health_invocable_actions.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5c1bacb1eea6cac9dce183c0f9276da5ddb179aa3fe4089890eddee27610ba6
description: Use the new invocable actions in Agentforce Health (formerly Health Cloud).
products:
  - Cross Cloud
release: "262"
---
# New and Changed Invocable Actions in Agentforce Health

Use the new invocable actions in Agentforce Health (formerly Health Cloud).

Build a FHIR-compliant payload to initiate eligibility and benefit verification for a member plan and clinical service request.

Use the new BuildEbvRequest action.

Parse the eligibility and benefit verification response from the isPriorAuthRequired call and extract the task ID for callback correlation.

Use the new ParseEbvResponse action.

Parse the first eligibility and benefit verification FHIR response and create coverage benefit records, including related benefit items and limits.

Use the new ParseEbvFhirResponse action.