---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b5ad6bdd6bb1c1b3ffcc995b598417e83f34db05389bdc53e493ac3020c7c9b
title: Enable the State Model Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_enable_the_state_model_version_181811.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_enable_the_state_model_version_181811.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 209ab2c537a3e43182fd5bb78f099afaf50fbc46b5d8468594615fcb79180c0a
description: Enabling the State Model Version disables editing of the State Rules and allows the State Model to run.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Enable the State Model Version

Enabling the State Model Version disables editing of the State Rules and allows the State Model to run.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

You must enable the Vlocity State Model Version before you can test the Vlocity State Model.

1. In the Report Card State Model V1 page, click the **Details** tab.
2. Click the Edit icon for the **Enabled** setting.
3. Check the **Enabled** box and click **Save**.

This is the last task in the current workflow. For the next task in the parent workflow, see [Workflow for Testing a State Model](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_testing_a_state_model_181837.htm&release=264.0.0&type=5 "Testing a State Model involves taking the \"happy path\" through the states, taking departures from this path, and testing every rule and action. If your State Model is especially complex, you can test it after creating all the rules, then test it again after creating the actions.").