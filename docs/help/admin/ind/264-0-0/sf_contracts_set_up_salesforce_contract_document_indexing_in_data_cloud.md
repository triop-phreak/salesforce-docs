---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18caefd0e230222095be6c3a5d1f74624790c981eb5dcaa7bbb91abe3d99770a
title: Set Up Salesforce Contract Document Indexing in Data Cloud for Manual Contract Search Set Up
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_set_up_salesforce_contract_document_indexing_in_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_salesforce_contract_document_indexing_in_data_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81772f84e24228d49278fc9aa637747f89fa642ce76b766400a53ba982d362de
description: Configure Salesforce CRM connector to stream contract documents and metadata into Data Cloud. This configuration enables AI-powered semantic search through vector embeddings that interpret natural language queries and return relevant results.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Set Up Salesforce Contract Document Indexing in Data Cloud for Manual Contract Search Set Up

Configure Salesforce CRM connector to stream contract documents and metadata into Data Cloud. This configuration enables AI-powered semantic search through vector embeddings that interpret natural language queries and return relevant results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49758e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49758e69 ">To set up contract document indexing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49758e69 ">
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

#### See Also

- [Map Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_map_custom_data_model_objects.htm&type=5&language=en_US)
- [Ingest File Attachments from All Salesforce Objects to Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect_content_document.htm&type=5&language=en_US)

## Create a Data Stream

1. In Data Cloud, go to Data Streams, and click **New**.
2. Select **Salesforce CRM**, and click **Next**.
3. Click **View Objects**.
4. Select **Content Document**, **Content Version**, **Contract Document Version**, and **Contract Document Version Content Document objects**.
5. Click **Next**.
6. For each object, set **Other** as the object category.
    
    Some field labels exceed the 40-character limit and aren’t supported during data stream creation. You can replace the recommended labels with custom labels that are under 40 characters.
7. Update field labels to keep them to less than 40 characters.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:39.94082840236687%">
                <col style="width:29.585798816568047%">
                <col style="width:30.473372781065088%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49758e221">Object</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49758e224">Original Field Label</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49758e227">Recommended Field Label</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d49758e221 ">ContentDocument</td>

                  <td data-label="Original Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d49758e224 ">Prevent others from sharing and unsharing</td>

                  <td data-label="Recommended Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d49758e227 ">Stop others from sharing and unsharing</td>

                </tr>
                <tr class="">
                  <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d49758e221 ">ContentVersion</td>

                  <td data-label="Original Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d49758e224 ">Prevent others from sharing and unsharing</td>

                  <td data-label="Recommended Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d49758e227 ">Stop others from sharing and unsharing</td>

                </tr>
                <tr class="">
                  <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d49758e221 ">ContractDocumentVersion</td>

                  <td data-label="Original Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d49758e224 ">N/A</td>

                  <td data-label="Recommended Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d49758e227 ">N/A</td>

                </tr>
                <tr class="">
                  <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d49758e221 ">ContractDocVerContentDoc</td>

                  <td data-label="Original Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d49758e224 ">Contract Document Version Content Document ID</td>

                  <td data-label="Recommended Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d49758e227 ">CDV Content Document ID</td>

                </tr>
                <tr class="">
                  <td data-label="Original Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d49758e224 ">Related Contract Document Version Content Document ID</td>

                  <td data-label="Recommended Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d49758e227 ">Related CDV Content Document ID</td>

                </tr>
              </tbody>
            </table>
    
    To move between objects and update field labels, click the object names in the left panel.
8. Click the Edit icon next to the field name, change the label, and click **Apply**.
9. Click **Next**, and then click **Deploy**.

## Review and Configure Data Streams

1. Click a data stream.
    
    Each stream corresponds to one Data Lake Object (DLO).
2. In the Data Mapping section, click **Start**.
3. In the Data Model entities section, click **Select Objects**.
4. Search for the corresponding Data Model Object (DMO), and click the Add icon next to it.
    
     
    | Data lake object (dlo) | Data model object (dmo) |
    | --- | --- |
    | ContentDocument | Content Document |
    | ContractDocumentVersion | Contract Document Version |
    | ContractDocVerContentDoc | Contract Doc Version Content Doc |
5. Click **Done**.
    
    The source DLO fields appear on the left, and the target DMO fields appear on the right.
6. Search for the field in the DLO.
7. Search for the corresponding field in the DMO.
8. To create the mapping, click the DLO field, and then click the matching DMO field.
    
    Map these fields between each DLO and its corresponding DMO.
    
    ContentDocument to Content Document:
    
     
    | DLO field | DMO field |
    | --- | --- |
    | Latest Published Version ID | Latest Published Version |
    | Publish Status | Content Document Publish Status |
    | Size | Content Size |
    
    ContractDocumentVersion to Contract Document Version:
    
     
    | DLO field | DMO field |
    | --- | --- |
    | Contract ID | Contract |
    | Status | Contract Document Version Status |
    | Version Number | Version Number |
    
    ContractDocVerContentDoc to Contract Doc Version Content Doc:
    
     
    | DLO field | DMO field |
    | --- | --- |
    | ContentDocument ID | Content Document |
    | Contract Document Version ID | Contract Document Version |
    | CDV Content Document ID | Contract Doc Version Content Doc ID |
    
    For ContentVersion DLO and Content Document Version DMO, mapping happens automatically.
9. Click **Save & Close**.
10. Similarly, configure the other data streams.