---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 599a494de39b7bf12469e924fae5dcb209c3ea5c4e332a555a1da9fa761d7d8a
title: Add Insurance Benefits Eligibility Definitions Related Lists to Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_benefit_eligibility_related_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_benefit_eligibility_related_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62ec1faad63457905d76b47ed0a8b0378271759f7923b5496c60160abd67d514
description: Add relevant benefits eligibility and group class information to account and policy pages.
products:
  - Insurance
release: "264"
---
# Add Insurance Benefits Eligibility Definitions Related Lists to Pages

Add relevant benefits eligibility and group class information to account and policy pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55320e75">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55320e75 ">To use benefit eligibility definitions:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55320e75 ">Insurance Policy Management User</td>

            </tr>
          </tbody>
        </table>

## Add Related Lists to the Account Record

To make the Group Class and Insurance Benefits Eligibility Definitions related lists available to users, add them to the Account page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55320e165">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55320e165 ">To use benefit eligibility definitions:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55320e165 ">Insurance Policy Management User</td>

              </tr>
            </tbody>
          </table>

1. From the Object Manager, open the **Account** object.
2. Click **Page Layouts**.
3. On the layout assigned to your users, click **Edit**.
4. Click **Related Lists**.
5. Drag **Insurance Benefits Eligibility Definitions** from the available options and drop it onto the layout.
6. If you plan to use Group Classes, drag it from the available options onto the layout.
7. Save your changes.

## Add the Insurance Policy Benefit Eligibility Related List to Record Pages

To make the Insurance Policy Benefit Eligibility related list available to users, add it to the Insurance Policy or Insurance Policy Coverage page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55320e315">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55320e315 ">To use benefit eligibility definitions:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55320e315 ">Insurance Policy Management User</td>

              </tr>
            </tbody>
          </table>

1. From the Object Manager, open the **Insurance Policy** object.
2. Click **Page Layouts**.
3. On the layout assigned to your users, click **Edit**.
4. Click **Related Lists**.
5. Drag **Insurance Policy Benefits Eligibility** from the available options and drop it onto the layout.
6. Save your changes.
7. If necessary, repeat these steps with the Insurance Policy Coverage object.