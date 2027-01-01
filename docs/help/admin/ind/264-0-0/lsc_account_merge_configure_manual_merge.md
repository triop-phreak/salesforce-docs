---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0e7978eb03aec20031621581c25b4b1cbd53b7d432e261206cc319a10a78602
title: Configure Manual Account Merge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_merge_configure_manual_merge.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_merge_configure_manual_merge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9eb6466287c4c2a0b2742bb251fbcc3d39c79d0e72bac2d5250fc6a00dda9b7f
description: Let your users manually merge two accounts by adding the Account Merge quick action to account record pages. First, create the Account Merge action, and then add it to the Account page layout.
products:
  - Life Sciences
release: "264"
---
# Configure Manual Account Merge

Let your users manually merge two accounts by adding the Account Merge quick action to account record pages. First, create the Account Merge action, and then add it to the Account page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d256464e72">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d256464e72 ">To create the quick action and edit page layouts</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d256464e72 ">Life Sciences Commercial Admin permission set</td>

            </tr>
          </tbody>
        </table>

## Create an Action

Set up the Account Merge quick action on the Account object by using a Lightning web component.

1. From Setup, go to Object Manager, find and select **Accounts**.
2. Click **Button, Links, and Actions**, and then click **New Action**.
3. Select the action type as **Lightning Component**.
4. Select**lsc4ce:CustomerMerge** as the Lightning web component.
5. Enter Account Merge as the label and, if needed, add a description.
6. Save your changes.

## Add Account Merge Action to Account Page Layout

Give your users the option to merge accounts by adding the Account Merge action to the highlights panel on the Account layout and the Person Account page layout.

1. From Setup, go to Object Manager, find and select **Account**.
2. Select **Page Layout**, and then select **Account Layout**.
3. In the palette at the top, select **Mobile & Lightning Actions**.
4. If prompted, click the link to override the predefined actions.
5. From the Mobile & Lightning Actions category in the palette, drag the **Account Merge** action to the Salesforce Mobile and Lightning Experience Actions section.
6. Save your changes.
7. Repeat these steps to add the action to the Person Account Page layout.