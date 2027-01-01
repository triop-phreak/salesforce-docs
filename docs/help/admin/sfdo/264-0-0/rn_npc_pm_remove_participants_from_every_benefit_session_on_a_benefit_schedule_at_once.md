---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b29048626b7c14965ed996239531123976bd2d8f94ebc3f2e50890766a95736
title: Remove Participants from Every Benefit Session on a Benefit Schedule at Once
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/rn_npc_pm_remove_participants_from_every_benefit_session_on_a_benefit_schedule_at_once.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.rn_npc_pm_remove_participants_from_every_benefit_session_on_a_benefit_schedule_at_once.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 680c65fe40c7e1eeb7f97efc37ca286e8472701429c21ae39354f0f0981e8f44
description: You can now remove participants from future benefit sessions in a benefit schedule by using the Remove participants from schedule API, and avoid the painstaking task of removing them individually from each benefit session. When you run the API, the participant's related Benefit Disbursement records are deleted, and the Benefit Schedule Assignment records are updated to indicate their participation end date for that benefit.
products:
  - Education
release: "264"
---
# Remove Participants from Every Benefit Session on a Benefit Schedule at Once

You can now remove participants from future benefit sessions in a benefit schedule by using the `Remove participants from schedule` API, and avoid the painstaking task of removing them individually from each benefit session. When you run the API, the participant's related Benefit Disbursement records are deleted, and the Benefit Schedule Assignment records are updated to indicate their participation end date for that benefit.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-sfdo_release_notes_238_246-264-0-0-production-enus/091a5a7b-c926-4b19-9c99-9d95a1df8562/images/icon_note.png)

Note

This release is in preview. Features described in this document don't become generally available until the latest general availability date that Salesforce announces for this release. Before then, and where features are noted as beta, pilot, or developer preview, we can't guarantee general availability within any particular time frame or at all. Make your purchase decisions only on the basis of generally available products and features. Linked documentation might not include the new features or the links in these release notes might not work yet.

**Where**: This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions where Program Management is enabled.

SEE ALSO

[_Salesforce Help_: Remove Participants from a Benefit Schedule or Session](https://help.salesforce.com/s/articleview?id=sfdo.npc_pm_remove_participants_from_a_benefit_session.htm)