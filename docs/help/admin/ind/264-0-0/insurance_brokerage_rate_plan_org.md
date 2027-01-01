---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a3e6ab409372243d31236f7279501ec970cb4db53ab1ee2a82c6e0c97338bf5
title: Set Up Your Org to Support Rate Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_rate_plan_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_rate_plan_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c91a944ad64c0115a63628955d6c613531cc4fcd706b4f0dd5270d682e43cdd
description: Configure your Salesforce org to make Rate Plans available to your users.
products:
  - Insurance
release: "264"
---
# Set Up Your Org to Support Rate Plans

Configure your Salesforce org to make Rate Plans available to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d338069e75">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d338069e75 ">To use rate plan:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d338069e75 ">Insurance Policy Management User</td>

            </tr>
          </tbody>
        </table>

## Add the Rate Plan Related List to the Record Pages

To make the Rate Plan related list available to your users, add it to the page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d338069e165">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d338069e165 ">To use rate plan:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d338069e165 ">Insurance Policy Management User</td>

              </tr>
            </tbody>
          </table>

1. From the object management settings for the Insurance Policy object, go to **Page Layouts**.
2. On the layout assigned to your users, click **Edit**.
3. Click **Related Lists**.
4. Drag Insurance Rate Plans from the available options and drop it onto the layout.
5. Save your changes.
6. Similarly, update the **Insurance Policy Coverage** object.

## Add the Expected Revenue Amount Field

To view the expected revenue on Insurance Policy and Insurance Policy Coverage record pages, add the Expected Revenue Amount field on the respective record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d338069e306">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d338069e306 ">To use rate plan:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d338069e306 ">Insurance Policy Management User</td>

              </tr>
            </tbody>
          </table>

1. From the Object Manager, open the **Insurance Policy** object.
2. Click **Page Layouts** and select **Insurance Policy Layout**.
3. From the Fields section, drag **Expected Revenue Amount** field and drop it at the desired location on the page layout.
4. Save your changes.
5. Similarly, update the **Insurance Policy Coverage** object.