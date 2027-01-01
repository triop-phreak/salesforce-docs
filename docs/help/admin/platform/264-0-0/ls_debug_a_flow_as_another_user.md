---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58dc4c8e4e1f6b9f9d4755c5044c408a3dc1bb3eaed50747e1d225337a7a337d
title: Debug a Salesforce Scheduler Flow as Another User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_debug_a_flow_as_another_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_debug_a_flow_as_another_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be6dd56fa3100e28d3f1a8f2aa8c66d310bc47e2b0125632dfce3989f53309b4
description: Test and debug a flow as another user without logging in as that user. You can troubleshoot a flow by seeing the flow’s debug log as a user sees it.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Debug a Salesforce Scheduler Flow as Another User

Test and debug a flow as another user without logging in as that user. You can troubleshoot a flow by seeing the flow’s debug log as a user sees it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. In Setup, in the Quick Find box, enter Process Automation Settings, and then select **Process Automation Settings**.
2. Select the **Let admins debug flows as other users** checkbox.
3. Save your changes.
4. In Flow Builder, click **Debug**, and then select the **Run flow as another user** checkbox.
5. Choose the user to simulate while running the flow.
6. The flow debug run starts with the simulated user. Review the debug details.

#### See Also

- [Troubleshoot Flow Errors](https://help.salesforce.com/s/articleView?id=platform.flow_troubleshoot_email.htm&type=5&language=en_US)