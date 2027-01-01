---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a44a144a519d093a91436bd26f5196fe6b6024c5791a0630f75bea83b095502a
title: Enable Advanced Search for Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_search_enable_search_before_create_for_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_enable_search_before_create_for_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19ab8cf6bb7a612b7d22dcb81b09403f93208fd3aa7923076abe8f7d32eadf1f
description: Enable users to search for matching accounts before creating a new record on the standard Accounts tab. This prevents the creation of duplicate account records.
products:
  - Life Sciences
release: "264"
---
# Enable Advanced Search for Accounts

Enable users to search for matching accounts before creating a new record on the standard Accounts tab. This prevents the creation of duplicate account records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34435e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34435e68 ">To configure search before account creation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34435e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

To enable users to search for healthcare organizations (HCOs) on the mobile app, make sure they have access to at least one account record type that's not a person account record type.

1. From Setup, go to Object Manager, and select **Account**.
2. Click **Buttons, Links, and Actions**.
3. In the list of items on the page, locate New.
4. Click ![arrow icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_dropdown_icon_width_20px.png) next to New, and select **Edit**.
5. For Lightning Experience Override, select **Lightning component**, and then select **lsc4ce:SbcCreateAccount** from the dropdown.
6. Save your changes.