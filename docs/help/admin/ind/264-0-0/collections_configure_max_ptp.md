---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 002da9ea75299a3b5f10b12b70eb9f34750f16bad8d0b882dbe5bacc20691e09
title: Configure Maximum Promise to Pay Count
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_configure_max_ptp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_configure_max_ptp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d1dad7a2215dc2db795de81e8c05effe7b17bc4c7294d757a98d55c39681051
description: Set a limit on the number of promises to pay for a collection plan.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Maximum Promise to Pay Count

Set a limit on the number of promises to pay for a collection plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16947e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e68 ">To set a limit on the number of promises to pay:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16947e68 ">
              <p style="margin-bottom:0;">Collections and Recovery Admin permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Collections and Recovery Settings**.
2. Click **Maximum Promise to Pay Count**.
3. Enter a value, and save the changes.
    
    The MaximumPromisetoPayCount field on the Collection Plan object is updated with the value you enter. This value applies to the collection plan records created after the update but it doesn't apply to existing records. If a borrower requests a promise-to-pay agreement after the limit is set, the Create Promise to Pay action checks if the borrower has reached the limit. If the limit was reached, the flow doesn’t create a promise-to-pay agreement.