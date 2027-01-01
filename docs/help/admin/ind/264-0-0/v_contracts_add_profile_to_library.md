---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 569f8e34892f0e3898ee9c581c2c24edf9e1030a7d7a9f8f3460deaab7c7c7c3
title: Add Profile to a Library
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_add_profile_to_library.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_profile_to_library.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c4a24812b8eb8d7f5c7d6980ffcb1f99b4ff85ce2405f938d2db137cfb7791d
description: Provide Vlocity Document Template Library access to a profile to view all the generated documents.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Add Profile to a Library

Provide Vlocity Document Template Library access to a profile to view all the generated documents.

| REQUIRED EDITIONS AND USER PERMISSIONS |
| --- |
| Available in: Lightning Experience |
| Available with Vlocity Contract Lifecycle Management: Enterprise, Performance, and Unlimited editions. |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30%">
          <col style="width:70%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58839e70">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58839e73">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d58839e70 ">To share Vlocity Document Template Library with a profile.</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d58839e73 ">
              <p>ContractMgmtInd HINS Admin User</p>
              <p>OR</p>
              <p style="margin-bottom:0;">ContractMgmtInd CME Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In your Salesforce org, from Setup, enter Profiles in the Quick Find box, then select **Profiles**.
2. Click **Edit**, next to the profile that you want to provide Vlocity Document Template Library access.
3. Scroll to Administrative Permissions, and select **View All Data**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note You won’t be able to edit the View All Data setting if the profile was created with restricted permissions. Clone the profile to create a new profile, select View All Data, and assign the new profile to your user.
4. Save your changes.