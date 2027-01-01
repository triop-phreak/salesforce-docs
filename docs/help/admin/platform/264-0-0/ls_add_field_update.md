---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 027ab9ef2e34ec027732c41a0177cd771e1927940efd7654faf44af96eacf7cc
title: Add Field Update to the Approval Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_add_field_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_add_field_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15606d83411c9fe727d702841266ac5a3902c1d26c5602d41de8b150c70b39ef
description: Field updates change the selected field after the approval process is complete. For example, when a territory manager approves a shift, the Status field of the shift is updated from tentative to confirmed. You can add field updates for Initial Submission Actions, Final Rejection Actions, and Recall Actions.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Add Field Update to the Approval Process

Field updates change the selected field after the approval process is complete. For example, when a territory manager approves a shift, the Status field of the shift is updated from tentative to confirmed. You can add field updates for Initial Submission Actions, Final Rejection Actions, and Recall Actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Approval Processes, and then click **Approval Processes**.
2. Select the approval process to which you want to add the final approval action.
3. Under the selected action, click **Add New**, and then select **Field Update**.
    
    For example, under the Initial Submission Actions, click **Add New**, and then select **Field Update**.
4. Enter a name for the field update.
5. From the Field to Update dropdown list, select **Status**.
6. Save your changes.