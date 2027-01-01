---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd2aa82a0bee7dba0ced1172ca395c46dc7f147ffd9f88bdbdcde86fbecea9dc
title: Add the Activity Plan Lightning Component to the Account Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_configure_account_page_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_configure_account_page_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b34507d940535f0aa27f04b24c2d81e1b42e442afdd706adb553b6e5f645ff53
description: Embed performance metrics directly into your standard Account record page to provide sales teams with a contextual view of account goals and product-specific progress. Standardize this data-rich layout across your organization to ensure a consistent view of performance on every account. Users can also apply various filters to see the actual and potential goal completion rates.
products:
  - Life Sciences
release: "264"
---
# Add the Activity Plan Lightning Component to the Account Record Page

Embed performance metrics directly into your standard Account record page to provide sales teams with a contextual view of account goals and product-specific progress. Standardize this data-rich layout across your organization to ensure a consistent view of performance on every account. Users can also apply various filters to see the actual and potential goal completion rates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d224599e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d224599e66 ">To configure a Lightning component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d224599e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

The Activity Plan By Product component shows data only when the account is aligned to the active territory in the Territory Switcher. To see data for an account that belongs to a different territory, select that territory from the Territory Switcher.

1. On the Account record page, from the Setup menu, click **Edit Page**.
2. On the Lightning App Builder, from the Components section, drag the Activity Plan By Product component to an appropriate spot on the Account page.
3. In the Activity Plan By Product component properties, select a plan cycle type, such as AccountGoal or WeightedTerritoryGoal. The Activity Plan By Product component doesn't support product and activity filters for plan cycle weighted types.
4. Save your changes.
5. Click **Activation**.
6. Click **Assign as Org Default** and select **Desktop and Phone**.
7. Click **Next**, and save your changes.