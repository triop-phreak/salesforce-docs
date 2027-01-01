---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 185d9cd8c43a1b34c60316877b0edd7403219b32b77525e5098e8ea0347bde6b
title: View Rebate Claims in Partner Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm-pp-view-rebate-claim.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm-pp-view-rebate-claim.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9df9a125ea7f3b330c9cc50aca30585cf35f4b5b40d44b0dc7a457a5e221858
description: Configure and verify access to Price Protection entities within the Salesforce partner portal and enable the display of rebate claims using a customizable record list.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# View Rebate Claims in Partner Site

Configure and verify access to Price Protection entities within the Salesforce partner portal and enable the display of rebate claims using a customizable record list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19866e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19866e40 ">To access the Price Protection entities</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19866e40 ">Price Protection Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19866e40 ">To build and customize partner site</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19866e40 ">Experience Cloud User</td>

          </tr>
        </tbody>
      </table>

1. In Setup, goto Digital Experiences > All Sites and click **New**
2. In the Builder, navigate to the Page Editor.
3. Click **Add Component** and select **Record List**.
4. Configure the Data Source to display Rebate Claims.
5. Save and publish the changes.

Confirm that price protection entities are accessible to assigned partner users.

Verify that rebate claims are displayed correctly in the partner portal.

Ensure that customization settings are applied successfully.