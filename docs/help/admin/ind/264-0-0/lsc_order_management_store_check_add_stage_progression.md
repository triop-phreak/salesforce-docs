---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 317f4fe32b67b5e8ebd1e93e9223d7cbf02362323170bed5c635f20c29b48cda
title: Add Stage Progression Component on Visit Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_add_stage_progression.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_add_stage_progression.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77d73c47674b96cce5f3232cecb38a7438ed941b56b9a4af295b24b09fbf96f0
description: Add the stage path container component to the Visit record page, so the workflow's stage progression is visible on the record.
products:
  - Life Sciences
release: "264"
---
# Add Stage Progression Component on Visit Page

Add the stage path container component to the Visit record page, so the workflow's stage progression is visible on the record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d253370e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d253370e66 ">To add a stage progessrion on Visit page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d253370e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Visits**.
2. Open a visit record.
3. From the Settings menu, click **Edit Page**.
4. In the Components section, search for and drag the **LifeSciStagePathContainer** component onto the canvas.
5. Save your changes.