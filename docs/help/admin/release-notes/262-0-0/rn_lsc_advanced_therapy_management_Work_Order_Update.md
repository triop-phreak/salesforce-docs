---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7f4ab26b7c94c9f4427b47d3ac100cc3d189a5cc67a0a1d1ac70c9570bd72ea
title: Control Ad Hoc Task Creation in Advanced Therapy Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_lsc_advanced_therapy_management_Work_Order_Update.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_advanced_therapy_management_Work_Order_Update.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 317722f9598e3e96c4a24a0f74ea8bfe2f7bc1a3c4c2b6ce664ebbfd81f21611
description: Maintain therapy sequences and prevent unplanned deviations in patient care by restricting users from creating ad hoc tasks during work order step progression.
products:
  - Cross Cloud
release: "262"
---
# Control Ad Hoc Task Creation in Advanced Therapy Management

Maintain therapy sequences and prevent unplanned deviations in patient care by restricting users from creating ad hoc tasks during work order step progression.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions of Salesforce provisioned with the Health Cloud or Life Sciences Cloud license.

**How:** From the App Launcher, find and select **Care Program Enrollees**. Open a care program enrollee record, and then from the gear icon, click **Edit Page**. In Lightning App Builder, select the **Work Order Step Progression** component and select **Disable ad hoc task creation**.