---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d517bafba435fd32f3a815d33f98dbae7bbcea1eae773187a9e1009b389ce605
title: Deploy the Contract Document Data Kit for Contract Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_contract_search_datakit_deploy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_search_datakit_deploy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 654b125170ed8abb982a7ac8d7a46b89f8cabeff89340a1fff36c0bf0f37d71c
description: Automate contract search setup by deploying the prebuilt Contract Document data kit. With a single click, the data kit provisions Data Cloud components and a hybrid search index, requiring only a few manual access steps.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Deploy the Contract Document Data Kit for Contract Search

Automate contract search setup by deploying the prebuilt Contract Document data kit. With a single click, the data kit provisions Data Cloud components and a hybrid search index, requiring only a few manual access steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66014e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66014e71 ">To deploy the Contract Document data kit to your org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66014e71 ">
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

Before you begin

- Verify that the required Salesforce and Data Cloud licenses are available.
- Provide access to the data space, files, and the Contract object.
- Provide users with the necessary permissions to ingest, index, and search contract files in Data Cloud for Contract Search.

1. From Setup, in the Quick Find box, enter Contract Search, and select **Contract Search**.
2. Turn on **Contract Search with AI**.
3. Click **Deploy the Contract Document Data Kit to your org**.
4. Select a data space in the org where you want to deploy the contract document data.
5. Click **Deploy**.
    
    The deployment status changes to Started. The platform automatically creates:
    
    - Data streams to ingest contract data from your org
    - Data lake objects and data model objects to store and model data
    - A hybrid search index to enable fast and accurate contract search
    
    The Contract Document data kit is deployed to your org. Data Cloud components and mappings are provisioned automatically, and Contract Search is ready to use without any additional configuration. In the Deployment History section, the deployment status changes to Successful.

After you deploy the data kit, you need to [Set up a Contract Search integration user for data kit deployment](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_search_datakit_integration_user.htm&release=264.0.0&type=5 "Create and configure an integration user to control access to contract data in Data Cloud. This user is essential for supporting secure contract search operations.").