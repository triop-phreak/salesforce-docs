---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82b0ab7a49ca675fdca26190ce2958fd804de8c2f7bbb5454b1a1b64e63cb344
title: Set Default Statuses for Categories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_set_default_statuses_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_set_default_statuses_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b01cd4f7b4a45edc0e5628eafacf6c72f5424a08ae8a728d5bf251293c5d61c1
description: Set the default service appointment status that scheduling applies at each stage of an appointment's lifecycle.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Set Default Statuses for Categories

Set the default service appointment status that scheduling applies at each stage of an appointment's lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13331e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13331e64 ">To set default statuses for categories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13331e64 ">Workforce Scheduling Admin</td>

          </tr>
        </tbody>
      </table>

After you create service appointment statuses and map each one to a status category, set the default status for the categories that automated scheduling uses.

Set default statuses separately for each scheduling method that's enabled in your org: field and on-site. We recommend the following default statuses.

  
| Automated stage | On-Site | Field |
| --- | --- | --- |
| A service resource is assigned to the appointment. | Scheduled | Scheduled |
| The appointment is sent to the assigned resource. | NA | Dispatched |
| The appointment is canceled. | Canceled | Canceled |

1. From Setup, in the Quick Find box, enter Workforce Scheduling, and then select **Scheduling and Optimization**.
2. For each scheduling method that's enabled in your org, locate the default status settings.
    1. For field scheduling, select a default status for each category listed in the table.
    2. For on-site scheduling, select a default status for each category listed in the table.
3. Save your changes.