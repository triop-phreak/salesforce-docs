---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97362ecf60e3996aff55f3b2534a3988e6f583e3e4e97c7f5bcddc37159cfb93
title: Create the Provider Record Type for Contract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_provider_record_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_provider_record_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ac0472b775060bc858c0f3c71e0dfb81cb377bb774d7436624363aa722f62fb
description: At the end of the provider verification process, Salesforce creates contracts of Provider record type. It’s important that you set up the Provider record type for the Contract object to help your credentialing specialists complete the provider verification process seamlessly.
products:
  - Health
release: "264"
---
# Create the Provider Record Type for Contract

At the end of the provider verification process, Salesforce creates contracts of Provider record type. It’s important that you set up the Provider record type for the Contract object to help your credentialing specialists complete the provider verification process seamlessly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105013e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105013e66 ">To create a record type for Contracts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105013e66 ">Update on contracts</td>

          </tr>
        </tbody>
      </table>

1. From Setup, open the Object Manager, and go to the Contract object.
2. Under Record Types, click **New**.
3. Select **Master** from Existing Record Type.
4. Enter the label and name as **Provider**.
5. Provide a description for the record type.
6. Select **Active** to activate the record type.
7. Select **Make Available** next to a profile to make the record type available to users with that profile.
8. For selected profiles, if necessary, select **Make Default** next to a profile to make it the default record type for users of that profile.
9. Click **Next**.
10. Select **Contract Layout** as the page layout that displays for records with the Provider record type:
    - To apply a single page layout for all profiles, select **Apply one layout to all profiles** and choose the page layout from the dropdown list.
    - If you have multiple page layouts, apply different page layouts based on user profiles by selecting **Apply a different layout for each profile** and choosing a page layout for each profile.
11. Save your changes.