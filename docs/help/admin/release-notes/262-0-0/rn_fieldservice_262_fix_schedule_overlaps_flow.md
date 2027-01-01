---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4588ab96432d7f640fe6bd684496b70d9655e9ee9c02cbe9cb5937eafb2128f
title: Fix Schedule Overlaps Easily with an Automated Scheduling Flow (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_fieldservice_262_fix_schedule_overlaps_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_262_fix_schedule_overlaps_flow.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ddb15e9465dd930ee0cfb7eb01083c7013031966797b03bd00c316373e81896
description: Tackle scheduling challenges with an automated flow that optimizes resource schedules to resolve overlaps that occur due to an appointment ending late. Use the flow template recommendations, or adjust the template to suit your use case.
products:
  - Cross Cloud
release: "262"
---
# Fix Schedule Overlaps Easily with an Automated Scheduling Flow (Generally Available)

Tackle scheduling challenges with an automated flow that optimizes resource schedules to resolve overlaps that occur due to an appointment ending late. Use the flow template recommendations, or adjust the template to suit your use case.

**Where:** This feature is available in Lightning Experience and Salesforce Classic in Enterprise, Unlimited, and Developer editions with the Field Service managed package installed.

**How:** In Setup, go to Field Service Settings and verify that Field Service Enhanced Scheduling and Optimization is enabled. In the Field Service Admin app, go to Field Service Settings and select **Scheduling**. In the General Logic tab, select **Enable the Fix Schedule Overlaps flow** and update the flow API name. Then in Setup, go to Process Automation and select **Flows**. Open the Fix Schedule Overlaps flow and use it as is, or save a copy of the flow template and modify it as needed.

#### See Also

- [_Salesforce Help_: Transition to Enhanced Scheduling and Optimization](https://help.salesforce.com/s/articleView?id=sf.pfs_enhanced_transition.htm&language=en_US)
- [_Salesforce Help_: Fix Overlaps Using an Automated Scheduling Flow](https://help.salesforce.com/s/articleView?id=sf.pfs_enhanced_fix_schedule_overlaps_flow.htm&language=en_US)