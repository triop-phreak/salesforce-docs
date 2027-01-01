---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6532d0e51818001515e153ae4d0bf2ad514e4087afc80ca366dc030250c9f7a
title: Add an Approval Step to the Approval Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_add_approval_step.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_add_approval_step.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a183fe3b3ee5f0d2514d7e3c35c3f50fbedf23871f2d4704f35f5dcef31e873
description: Add an approval step to determine the records that can advance to that step and the approver, and whether to let an approver’s delegate respond to the requests.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Add an Approval Step to the Approval Process

Add an approval step to determine the records that can advance to that step and the approver, and whether to let an approver’s delegate respond to the requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note

You can add steps to an approval process only if it’s inactive.

1. From Setup, in the Quick Find box, enter Approval Processes, and then click **Approval Processes**.
2. Select the approval process to which you want to add the approval step.
3. Under Approval Steps, click **New Approval Step**.
4. Enter a name for the approval step, and then click **Next**.
5. Select the **All records should enter this step** radio button, and then click **Next**.
6. Select the **Automatically assign to queue** radio button, and then select a queue.
7. Save your changes.