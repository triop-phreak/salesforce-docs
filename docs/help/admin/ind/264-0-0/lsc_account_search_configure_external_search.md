---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81655b0b9fbe0f3cc2396ad89ce87c429bb51050b94ffb07ac15631fd9ea5b21
title: Configure External Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_search_configure_external_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_configure_external_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c6a7be812346b50bbbb28e5031d91ed3c794a2fc7fd49966306f99cf0e32359
description: Customize the behavior of external search functionality for users‌. You can configure these settings at the org and user levels.
products:
  - Life Sciences
release: "264"
---
# Configure External Search

Customize the behavior of external search functionality for users‌. You can configure these settings at the org and user levels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d182128e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182128e68 ">To configure external search:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182128e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**. Then, select **Account Management**.
2. Select **External Search** and then select **Enable users to download out-of-contract accounts**.
3. Configure settings at the user level.
    1. Select **External Search User Settings**.
    2. Set the user’s limit for downloading out-of-contract accounts for the org or for a particular user.
4. Configure settings at the org level.
    1. Select **External Search Org Settings**.
    2. Select an active external system for search from the dropdown.
        
        If you don't select an option, users can’t perform external search.
    3. Specify the integration definition API to connect with the external system for external search.
    4. Set the org’s limit for downloading out-of-contract accounts.
        
        If you exceed the org limit when you download out-of-contract accounts from an external system, all out-of-contract downloads are blocked for all users. If the org limit is available, the user limit is checked before downloading.