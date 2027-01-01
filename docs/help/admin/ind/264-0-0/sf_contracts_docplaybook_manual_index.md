---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d32ec31338fbc53bcaf68dd31da9cfae4e96d25249bea9847fd29f75ebbae523
title: Manually Configure Document Playbook Data Streams and Search Index
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_docplaybook_manual_index.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_manual_index.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ed8bfe0f2d64fc9fb3e0058489aa1b50a73ad6e03732a850bc3595a24df875e
description: If you don't want to use the index that the Document Playbook Data Kit creates, manually set up the data streams and search index that ingest and index playbook content in Data 360. Start here to give the Data Cloud Salesforce Connector the required permissions, and then complete the data streams and search index child tasks. The Document Playbook Data Kit deployment remains the recommended configuration.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Manually Configure Document Playbook Data Streams and Search Index

If you don't want to use the index that the Document Playbook Data Kit creates, manually set up the data streams and search index that ingest and index playbook content in Data 360. Start here to give the Data Cloud Salesforce Connector the required permissions, and then complete the data streams and search index child tasks. The Document Playbook Data Kit deployment remains the recommended configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10059e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10059e69 ">To manually configure Document Playbook indexing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10059e69 ">
              <p>Data Cloud Architect [Home Org] </p>
              <p>OR</p>
              <p>Data Cloud One [Companion Org]</p>
              <p> AND
              </p>
              <p style="margin-bottom:0;">Document Playbook Designer, CLM Admin User, and Contracts AI User</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Turn on Document Playbook Management from Document Playbook Settings. See [Turn On Document Playbook Management](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_turn_on.htm&release=264.0.0&type=5 "When you turn on Document Playbook, playbook content is stored and indexed in Data 360 (formerly Data Cloud), so risk analysis can retrieve the most relevant guidance for the record type of the contract under review. Document Playbook requires a Data 360 license.").
- Set up Data 360 and provide access to the data space that stores Document Playbook data. See [Turn On Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US).
- Turn on Einstein Generative AI. See [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Permission Sets, select **Permission Sets**, and then click **Data Cloud Salesforce Connector**.
    
    Give the Data Cloud Salesforce Connector the permissions required to ingest, index, and search document playbook content in Data 360. With this access, Data 360 can read Document Playbook records and files. The Document Playbook Data Kit configures this access automatically when you use the recommended setup.
2. Provide app permissions.
    1. Under Data Cloud Salesforce Connector, click **App Permissions**.
    2. Click **Edit**, and select **Query Non Vetoed Files**.
    3. Save your changes.
3. Provide system permissions.
    1. Under Data Cloud Salesforce Connector, click **System Permissions**.
    2. Click **Edit**.
    3. Select **Create and manage document playbooks**.
    4. Select **Access the document playbooks**.
    5. Save your changes.
4. Provide object permissions.
    1. Under Data Cloud Salesforce Connector, click **Object Permissions**.
    2. Click **Document Playbook**, and then click **Edit**.
    3. Select **Read** and **View All Records**.
    4. Add the same permissions to Document Playbook Version.
5. Provide data space permissions.
    1. Under Data Cloud Salesforce Connector, click **Data Cloud Data Space Management**.
    2. Click **Edit**, and select the required data spaces.
    3. Save your changes.
    4. From the permission sets, click **Data Cloud Architect**, and then click **Data Cloud Data Space Management**.
    5. Click **Edit**, and select the required data spaces.
    6. Save your changes.

Next, create and map the data streams that ingest Document Playbook content into Data 360. See [Manually Configure Document Playbook Data Streams](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_manual_datastreams.htm&release=264.0.0&type=5 "Create and map the data streams that ingest Document Playbook content and file metadata into Data 360 (Data Cloud). Complete this task after you give the Data Cloud Salesforce Connector the required permissions.").

Then, create the hybrid search index that risk analysis uses. See [Manually Create a Document Playbook Search Index](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_manual_search_index.htm&release=264.0.0&type=5 "Create the hybrid search index that Salesforce uses to match contract sections against document playbook content during risk analysis. Complete this task after you configure the Document Playbook data streams.").

1. **[Manually Configure Document Playbook Data Streams](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_manual_datastreams.htm&release=264.0.0&type=5)**  
    Create and map the data streams that ingest Document Playbook content and file metadata into Data 360 (Data Cloud). Complete this task after you give the Data Cloud Salesforce Connector the required permissions.
2. **[Manually Create a Document Playbook Search Index](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_manual_search_index.htm&release=264.0.0&type=5)**  
    Create the hybrid search index that Salesforce uses to match contract sections against document playbook content during risk analysis. Complete this task after you configure the Document Playbook data streams.