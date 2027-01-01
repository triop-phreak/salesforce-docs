---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57263eafa0db0d0d78561e5cb5b7af0ba6ae2967f86ddaa2daf366be137ea725
title: New and Changed Connect APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/rn_npc_pm_new_and_changed_connect_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.rn_npc_pm_new_and_changed_connect_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06522090997244e24126e21a6caf8b2e7151cab4c62c50bf0fc6e0aab90bef1e
description: Connect REST APIs help customers, partners, and ISVs integrate with Salesforce software and UIs.
products:
  - Education
release: "264"
---
# New and Changed Connect APIs

Connect REST APIs help customers, partners, and ISVs integrate with Salesforce software and UIs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-sfdo_release_notes_238_246-264-0-0-production-enus/091a5a7b-c926-4b19-9c99-9d95a1df8562/images/icon_note.png)

Note

This release is in preview. Features described in this document don't become generally available until the latest general availability date that Salesforce announces for this release. Before then, and where features are noted as beta, pilot, or developer preview, we can't guarantee general availability within any particular time frame or at all. Make your purchase decisions only on the basis of generally available products and features. Linked documentation might not include the new features or the links in these release notes might not work yet.

Get field set names of an entity

Make a GET request to the new `/services/data/v59.0/connect/fieldset/${object api name}` resource.

Remove benefit participants from a benefit schedule

Make a DELETE request to the new `/connect/program-mgmt/benefit-schedules/${benefitScheduleId}/benefit-assignments?ids=<BA ids>` resource.

**Where**: This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions where Program Management is enabled.

SEE ALSO:

[_Developer Documentation_: Program Management Business APIs](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/program_mgmt_business_apis.htm)