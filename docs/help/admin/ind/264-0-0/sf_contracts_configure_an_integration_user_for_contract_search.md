---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dee88ae312a549cd02fe2255e6fd7c1639dc624ad08bf7c1367aa7dcb333b476
title: Configure an Integration User for Manual Contract Search Set Up
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_configure_an_integration_user_for_contract_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_an_integration_user_for_contract_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66654d2f743fff5420dbf2dba007da03e6e9e7b6f6c47929a148e216d5cd4183
description: Create and configure an integration user to control access to contract data in Data Cloud. This user is required to support secure contract search operations.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Configure an Integration User for Manual Contract Search Set Up

Create and configure an integration user to control access to contract data in Data Cloud. This user is required to support secure contract search operations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21325e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21325e71 ">To configure an integration user:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21325e71 ">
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

1. Create an integration user in Home org.
    1. In Setup, find and select **Users**.
    2. Click **New User**.
    3. Set User License as **Salesforce Integration**.
    4. Make sure Profile is set to **Minimum Access – API Only Integrations**.
    5. Update the required fields and save your changes.
    6. In the Permission Set Assignments section, click **Edit Assignments**.
    7. Move **Data Cloud User** from Available Permission Sets to Enabled Permission Sets.
    8. Save your changes.
2. Configure the integration user for contract search in Home org.
    1. In Setup, find and select **Contract Search**.
    2. Select **Enable Contract Search with AI**.
    3. Set **Search Index** as **Contract Document Version**.
    4. For **Contract Search Integration User**, select the integration user you created.
    5. Save your changes.