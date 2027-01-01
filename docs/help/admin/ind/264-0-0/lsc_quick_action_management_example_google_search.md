---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 342cea17926f918122ca307978bacc73ab9552b9bacb427bf07a5d0d358e8cfc
title: Configure a Google Search Action on an Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_quick_action_management_example_google_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_example_google_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 156ec1c847f1ffa41161c56208c85f06e7e88afc990e9e8f86ddf0d9b7fc26c3
description: Configure a Custom Action that searches Google using the account name to quickly look up account information without leaving the app.
products:
  - Life Sciences
release: "264"
---
# Configure a Google Search Action on an Account

Configure a Custom Action that searches Google using the account name to quickly look up account information without leaving the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d154870e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d154870e66 ">To configure Custom Actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d154870e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, open **Object Manager**, select **Account**, click **Buttons, Links, and Actions**, and click **New Action**.
2. Enter values in these fields.
    
     
    | Field | Value |
    | --- | --- |
    | Object Name | Account |
    | Action Type | Lightning Web Component |
    | Lightning Web Component | helloWorld |
    | Label | Google Search |
    | Name | Google |
3. From the Admin Console, select **Quick and Custom Action Administration**, click **Custom Actions**, and click **New**.
4. Enter values in these fields.
    
     
    | Field | Value |
    | --- | --- |
    | Label | Google |
    | Name | Google |
    | Entity Object | SObject |
    | Action Type | URL |
    | Target Type | External |
    | Action Target | `https://www.google.com/search` |
    | Target Parameters | `q={Account.Name}` |
    | Quick Action | Google |
    | Entity Name | Account |