---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dac5a2afa516bc5f066da85cf624cbe7765556f92dd11f7811b449bf47016019
title: Configure Section Access Control Permissions in Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_section_control.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_section_control.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4e48404f9ef9ef6233f338b90ddbff11b24022a1baf2b1150e4a1c1d00ae1a6
description: The admin sets up and assigns the required permissions for template designers and contract authors to use section access control during internal reviews.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Configure Section Access Control Permissions in Salesforce Contracts

The admin sets up and assigns the required permissions for template designers and contract authors to use section access control during internal reviews.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Professional**, **Enterprise**, **Unlimited**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d67996e82">USER PERMISSIONS NEEDED</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d67996e82 "> To create a permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67996e82 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d67996e82 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67996e82 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Permission Sets in the Quick Find box, and then select **Permission Sets**.
2. Click **New**, enter a name for the permission set, and save it.
3. In the permission set, click **System Permissions**, and then click **Edit**.
4. Search for and select the required permissions.
    - For template designers, select **View All Profiles**.
    - For contract authors, select **View All Profiles** and **Manage Users**.
5. Save your changes.
6. Click **Manage Assignments**, and then click **Add Assignments**.
7. Select the users, and then click **Assign**.
8. Click **Done**.