---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91879d9f386d5c89c4eea4bc6c4f62956128255c03a11c78f9aaa9b8f0c66000
title: Deploy the Document Playbook Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_docplaybook_deploy_datakit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_deploy_datakit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18d6fc80a320d358b3246a5b2d0f6bccd65246c6f32e518eecec5ec9802841f0
description: Use the Document Playbook Data Kit to create the data streams and hybrid search index that ingest and index playbook content in Data 360. The data kit is a single deployable bundle and is the recommended setup path.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Deploy the Document Playbook Data Kit

Use the Document Playbook Data Kit to create the data streams and hybrid search index that ingest and index playbook content in Data 360. The data kit is a single deployable bundle and is the recommended setup path.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46881e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46881e69 ">To deploy the Document Playbook Data Kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46881e69 ">
              <p>Data Cloud Architect [Home Org] </p>
              <p>OR</p>
              <p>Data Cloud One [Companion Org]</p>
              <p>
                AND </p>
              <p style="margin-bottom:0;">Document Playbook Designer, CLM Admin User, and Contracts AI User</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Assign a Data Cloud Architect to the admin who deploys the data kit.
- [Turn On Document Playbook Management](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_turn_on.htm&release=264.0.0&type=5 "When you turn on Document Playbook, playbook content is stored and indexed in Data 360 (formerly Data Cloud), so risk analysis can retrieve the most relevant guidance for the record type of the contract under review. Document Playbook requires a Data 360 license.").
- [Turn On Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US).
- Turn on Einstein Generative AI. See [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).

1. On the Document Playbook Settings page, go to the Document Playbook Data Kit section.
    
    Give the applicable users and the connector the permissions required to ingest, index, and search document playbook content in Data 360. With this access, Data 360 can read Document Playbook records and files.
2. From Setup, in the Quick Find box, enter Permission Sets, select **Permission Sets**, and then click **Data Cloud Salesforce Connector**.
3. Provide app permissions.
    1. Under Data Cloud Salesforce Connector, click **App Permissions**.
    2. Click **Edit**, and select **Query Non Vetoed Files**.
    3. Save your changes.
4. Provide system permissions.
    1. Under Data Cloud Salesforce Connector, click **System Permissions**.
    2. Click **Edit**.
    3. Select **Create and manage document playbooks**.
    4. Select **Access the document playbooks**.
    5. Save your changes.
5. Provide object permissions.
    1. Under Data Cloud Salesforce Connector, click **Object Permissions**.
    2. Click **Document Playbook**, and then click **Edit**.
    3. Select **Read** and **View All Records**.
    4. Add the same permissions to Document Playbook Version.
6. Provide data space permissions.
    1. Under Data Cloud Salesforce Connector, click **Data Cloud Data Space Management**.
    2. Click **Edit**, and select the required data spaces.
    3. Save your changes.
    4. From the permission sets, click **Data Cloud Architect**, and then click **Data Cloud Data Space Management**.
    5. Click **Edit**, and select the required data spaces.
    6. Save your changes.
7. Click **Deploy the Document Playbook Data Kit to your org**.
    
    Deploy the data kit once per data space.
8. In the Deploy document playbook data kit window, select a data space, and then click **Deploy**.
    
    The data kit creates batch upsert data streams for the Salesforce CRM objects.
9. In Data Kit Deployment History, refresh the page after a few minutes to check the deployment status.
    
    The deployment runs asynchronously and can take a few minutes. You can track the progress in the Data Kit Deployment History table.
    
    If the row shows failed, review the reason in Deployment Error, resolve the issue, and rerun the deployment.

To point Document Playbook at the deployed index, see [Configure Document Playbook Indexing](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_configure_indexing.htm&release=264.0.0&type=5 "Indexing controls how the playbook content is grouped into segments in Data 360 (Data Cloud). During risk analysis, Salesforce matches each contract section against the most relevant segment. Use the index deployed by the data kit, or create a custom index.").