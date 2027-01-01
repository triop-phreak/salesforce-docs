---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff77f893135f37e12fa34de23eb8f99c81383465e6d53ffa8dd1c6374659e420
title: Edit a Record Rollup Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rollup_definitions_edit_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_edit_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f6ffd8480ec8aed7556d7b7863a22c6b6a45e997644c9a286213e026e64b412
description: Edit only the definitions that are in the draft status or the inactive status.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Edit a Record Rollup Definition

Edit only the definitions that are in the draft status or the inactive status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Financial Services Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1202e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1202e66 ">To edit a record rollup definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1202e66 ">
              <p>Record Aggregation Access</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure that you deactivate a record rollup definition before you edit it. You can edit the name, description, filter conditions, and join conditions of a record rollup definition. However, you can't edit the rollup source and rollup target objects.

1. From Setup, in the Quick Find box, enter Rollup Definitions, and then select **Record Rollup Definitions**.
2. Click the definition that you want to edit.
3. Edit the filter conditions, and join conditions as required.
4. To edit the name and description, click ![Rollup edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-rollup_definitions-264-0-0-production-enus/6ad832c0-35a8-44bf-a265-cd4e2c0ef077/rollup_definitions/images/rollup_edit_icon.png), and make the changes.
5. Save the changes.