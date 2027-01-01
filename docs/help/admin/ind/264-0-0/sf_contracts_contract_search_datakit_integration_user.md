---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2b177facec922a78c0f2ea64084a00022598a35c03df2551c2f6ecab6d3a0a0
title: Set Up a Contract Search Integration User for Data Kit Deployment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_contract_search_datakit_integration_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_search_datakit_integration_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eab4a5c3917ed34dd1749e7ee00b776c06186fe012befa46f1fdd7c1670619e6
description: Create and configure an integration user to control access to contract data in Data Cloud. This user is essential for supporting secure contract search operations.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Set Up a Contract Search Integration User for Data Kit Deployment

Create and configure an integration user to control access to contract data in Data Cloud. This user is essential for supporting secure contract search operations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5273e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5273e71 ">To configure an integration user:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5273e71 ">
              <p>Data Cloud Architect [Home Org] </p>
              <p>OR</p>
              <p>Data Cloud One [Companion Org]</p>
              <p> AND
              </p>
              <p>CLM Admin User</p>
              <p> AND </p>
              <p style="margin-bottom:0;">Contracts AI User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create an integration user in the Home org.
    1. In Setup, find and select **Users**.
    2. Click **New User**.
    3. Set the user license to **Salesforce Integration**.
    4. Set the profile to **Minimum Access – API Only Integrations**.
    5. Update the required fields, and save your changes.
    6. In the Permission Set Assignments section, click **Edit Assignments**.
    7. Move **Data Cloud User** from Available Permission Sets to Enabled Permission Sets.
    8. Save your changes.
2. Configure the integration user for contract search in the Home org.
    1. In Setup, find and select **Contract Search**.
    2. Select **Enable Contract Search with AI**.
    3. Set the Search Index to **Contract Document Search**.
    4. For contract search integration user, select the integration user you created.
    5. Save your changes.
3. \[Optional\] Create an integration user in the Companion org.
    1. In Setup, find and select **Users**.
    2. Click **New User**.
    3. Set the user license to **Salesforce Integration**.
    4. Set the profile to **Minimum Access – API Only Integrations**.
    5. Update the required fields, and save your changes.
    6. In the Permission Set Assignments section, click **Edit Assignments**.
    7. Move **Data Cloud One** from Available Permission Sets to Enabled Permission Sets.
    8. Save your changes.
4. \[Optional\] Configure the integration user for contract search in the Companion org.
    1. In Setup, find and select **Contract Search**.
    2. Select **Enable Contract Search with AI**.
    3. Set the Search Index to **Contract Document Search**.
    4. For contract search integration user, select the integration user you created.
    5. Save your changes.

After you set up a contract search integration user for data kit deployment, you can also optionally Set Up Data Governance for Contract Search For Manual and Data Kit Setup.