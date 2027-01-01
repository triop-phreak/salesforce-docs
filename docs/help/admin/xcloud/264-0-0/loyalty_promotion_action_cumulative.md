---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c517115347a78ee4bb7eccc108ba19a0fd50f1380f4fe7bbb04bdf7e901c66f7
title: Update Member's Progress Toward Attaining a Cumulative Promotion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_promotion_action_cumulative.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_promotion_action_cumulative.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c96612a238073f5781a81fdeb85145f15631fdcbc056a84a3046b96973593bbc
description: Members who achieve a specific target can avail a cumulative promotion. Members can achieve the target across multiple transactions. Use the Update Progress For Cumulative Promotion Usage action to update a member’s progress toward attaining a cumulative promotion.
products:
  - Loyalty Management
release: "264"
---
# Update Member's Progress Toward Attaining a Cumulative Promotion

Members who achieve a specific target can avail a cumulative promotion. Members can achieve the target across multiple transactions. Use the Update Progress For Cumulative Promotion Usage action to update a member’s progress toward attaining a cumulative promotion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16587e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16587e72 ">To create a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16587e72 ">Manage Flows</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16587e72 ">To access Loyalty Management actions in Flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16587e72 ">Loyalty Management</td>

          </tr>
        </tbody>
      </table>

After you run the action, Cumulative Usage Completed and Cumulative Usage Complete Percentage fields of the member’s Loyalty Program Member Promotion record automatically update. If the action processes the member's first usage toward attaining the promotion, a new Loyalty Program Member Promotion record is created and associated with the member. The value of the Cumulative Usage Completed field is updated using the formula: current value of field + value member added by usage.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select a flow type, and then click **Next**.
4. Select a layout.
5. Click +.
6. Select **Action**.
7. From the Category section, select **Loyalty**.
8. Search and select the **Update Progress For Cumulative Promotion Usage** action.
9. Enter a name and an API name for the action.
10. Enter these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16587e204">Input</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16587e207">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d16587e204 ">Loyalty Program Member ID</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16587e207 ">ID of the member whose usage you want to update.</td>

              </tr>
              <tr class="">
                <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d16587e204 ">Promotion ID</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16587e207 ">ID of the Cumulative type promotion you’re updating the member's usage for.</td>

              </tr>
              <tr class="">
                <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d16587e204 ">Usage Increment for Cumulative Promotion</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16587e207 ">
                  <p>Positive whole number to add to the member's usage.</p>
                  <p style="margin-bottom:0;">For example, if a member has
                    completed two units toward the cumulative usage for a promotion, enter
                    <kbd>2</kbd>.
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
11. Click **Done**.
12. Save your changes, and then activate the flow.

The action updates the fields of the relevant Loyalty Program Member Promotion record and also provides these outputs:

 
| Output | Description |
| --- | --- |
| Cumulative Usage Target | Target value to attain the promotion. |
| Updated Cumulative Usage Completed | Value member has achieved so far. The formula is: previously achieved value + increment in value specified in the input. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example A member has to achieve a target of purchasing 10 products to attain a promotion. The member purchases 2 items. In the Usage Increment for Cumulative Promotion input parameter, enter 2. The action shows 2 as the value of the Updated Cumulative Usage Completed output parameter. In the member's next transaction, the member purchases 4 items. Now enter 4 as the value of the Usage Increment for Cumulative Promotion input parameter. The action shows 6 (2+4) as the value of the Updated Cumulative Usage Completed output parameter.