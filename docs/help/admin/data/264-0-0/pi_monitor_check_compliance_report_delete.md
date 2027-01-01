---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bc1a8f3062b16ab588b6e2c4e350e4d43d174bcbb49908d276f6fb3fd2ff98c
title: Generate a Report and Delete Compliance Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_check_compliance_report_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_report_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9510c8fb609b79d34325239ec27d87679af3137c12efebfc69b053a4430a6bf
description: Generate a compliance report of the logs and models linked to a compliance item, and delete compliance items that you no longer need.
release: "264"
---
# Generate a Report and Delete Compliance Items

Generate a compliance report of the logs and models linked to a compliance item, and delete compliance items that you no longer need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>.</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d16381e50">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16381e50 ">To generate a report or delete compliance items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16381e50 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

Create a compliance item. See [Create Risks, Obligations, and Controls](https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_compliance_create.htm&release=264.0.0&type=5 "Create the compliance items that represent your rules. A control defines the rule that checks; risks and obligations describe the objectives a control supports.").

A compliance report captures the logs and models linked to an item over a reporting period, which is useful for audits. Delete an item when it's no longer part of your compliance program.

1. Generate a compliance report.
    1. Select a compliance item, right-click it, and select **Generate compliance report**.
    2. Select the publication date and click **Generate**.
        
        A confirmation appears, and downloads an Excel workbook that lists the logs or models linked to the compliance item during the reporting period.
2. Delete a compliance item by right-clicking it and selecting **Delete**. To delete several, select their checkboxes and click the delete icon at the top of the page.