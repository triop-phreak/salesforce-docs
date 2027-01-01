---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 962c62c0c7488c43254d92463b7609efd9fa2e5e5ae999376b638dba3d4ef3ce
title: Set Up Data 360 for Complaint Management with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_data_cloud_for_complaint_resolution_with_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_data_cloud_for_complaint_resolution_with_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7467722f27645c93d40344ae572623f7bd652bd921eba2a7b6c41cb5914e25fa
description: Connect your Public Sector org to Data 360 and turn on permissions required to ingest Case, Public Complaint, and Regulatory Code data into Data 360. Set up data streams for the Case, Public Complaint, and Regulatory Code objects. Finally, create hybrid search retrievers to use as resources in prompt templates that the agent actions call.
products:
  - Public Sector
release: "264"
---
# Set Up Data 360 for Complaint Management with Agentforce

Connect your Public Sector org to Data 360 and turn on permissions required to ingest Case, Public Complaint, and Regulatory Code data into Data 360. Set up data streams for the Case, Public Complaint, and Regulatory Code objects. Finally, create hybrid search retrievers to use as resources in prompt templates that the agent actions call.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Connect Public Sector to Data 360

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29081e81">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e81 ">To connect Public Sector to Data 360:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e81 ">Data Cloud Admin permission set</td>

            </tr>
          </tbody>
        </table>

1. From Setup, click **Data Cloud Setup**.
2. In Data Cloud Setup, in the Quick Find box, enter Salesforce CRM, and then select **Salesforce CRM**.
3. Click **New**.
4. Click **Connect to a Salesforce Org**, and then click **Next**.
5. Enter a connection alias, and then click **Proceed**.
6. Log in to your Public Sector org with the admin credentials.

## Enable Object and System Permissions in the Data 360 Salesforce Connector Permission Set

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29081e186">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e186 ">To turn on permissions in the permission set:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e186 ">Manage Profiles and Permission Sets</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Permission, and then select **Permission Sets**.
2. Select the **Data Cloud Salesforce Connector** permission set.
3. Select **Object Settings**.
4. Select **Public Complaints**, and then click **Edit**.
5. In Object Permissions, turn on the Read and View All Records permissions.
6. In Field Permissions, turn on read access for every field.
7. Save your changes.
8. Similarly, in Object Settings, enable the object and field permissions for Cases and Regulatory Codes objects using this table as a guide.
    
      
    | Object | Object Permissions | Field Permissions |
    | --- | --- | --- |
    | Case | Read, View All Records, and View All Fields | Read access for every field |
    | Regulatory Code | Read, View All Records, and View All Fields | Read access for every field |
9. In Data Cloud Salesforce Connector permission set, select **System Permissions**, and then click **Edit**.
10. Turn on these permissions.
    1. Allows internal org users to access Investigative Case Management objects and features.
    2. Grant users access to Public Sector features.
    3. Provides access to Complaints Management features and objects.
11. Save your changes.

## Create Data Streams

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29081e401">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e401 ">To create data streams:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e401 ">Data Cloud Admin permission set</td>

            </tr>
          </tbody>
        </table>

1. From the App Launcher, find and select **Data Cloud**.
2. On the Data Streams tab, click **New**.
3. From connected sources, select **Salesforce CRM**, and click **Next**.
4. Select **View Objects**.
5. Search for and select Case, Public Complaint, and Regulatory Code, and click **Next**.
6. In Object Category, select **Other**.
7. (Optional) For each object, enter your own DLO label, API name, and data stream name, or accept the default names. The data stream name defaults to the object label and the alias that’s provided when setting up connection to a Salesforce CRM org.
8. Click **Next**, and deploy your data stream.

## Map Data Lake Object and Data Model Object Fields

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29081e520">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e520 ">To map Data Model Object fields:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e520 ">Data Cloud Admin permission set</td>

            </tr>
          </tbody>
        </table>

1. From the App Launcher, find and select **Data Cloud**.
2. On the Data Streams tab, select the data stream for Case.
3. Under Data Mapping, click **Start**. The field-mapping canvas shows your source DLO on the left and target DMO on the right.
4. Under Data Model Entities, click **Select Objects**.
5. In the Standard Data Model, search for and select the Case object, and click **Done**.
6. Select the field to map in the DLO and click the related field on the DMO to establish mapping connection.
    
    Map the fields using this table as a guide. When you map a pair of fields, an arrow connects them.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col>
                <col>
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29081e605">
                    <p style="margin-bottom:0;">Case DLO Field</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29081e611">
                    <p style="margin-bottom:0;">Case DMO Field</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Case DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e605 ">
                    <p style="margin-bottom:0;">Closed</p>
                  </td>

                  <td data-label="Case DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e611 ">
                    <p style="margin-bottom:0;">Closed</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Case DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e605 ">
                    <p style="margin-bottom:0;">Description</p>
                  </td>

                  <td data-label="Case DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e611 ">
                    <p style="margin-bottom:0;">Description</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Case DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e605 ">
                    <p style="margin-bottom:0;">Subject</p>
                  </td>

                  <td data-label="Case DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e611 ">
                    <p style="margin-bottom:0;">Subject</p>
                  </td>

                </tr>
              </tbody>
            </table>
7. Save your changes.
8. Similarly, map the fields for the Public Complaint and Regulatory Code data model objects using these tables as guide.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col>
                <col>
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29081e694">
                    <p style="margin-bottom:0;">Public Complaint DLO Field</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29081e700">
                    <p style="margin-bottom:0;">Complaint DMO Field</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Public Complaint DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e694 ">
                    <p style="margin-bottom:0;">Business Address</p>
                  </td>

                  <td data-label="Complaint DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e700 ">
                    <p style="margin-bottom:0;">Business Address</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Public Complaint DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e694 ">
                    <p style="margin-bottom:0;">Business Name</p>
                  </td>

                  <td data-label="Complaint DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e700 ">
                    <p style="margin-bottom:0;">Business Name</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Public Complaint DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e694 ">
                    <p style="margin-bottom:0;">Comments</p>
                  </td>

                  <td data-label="Complaint DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e700 ">
                    <p style="margin-bottom:0;">Comments</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Public Complaint DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e694 ">
                    <p style="margin-bottom:0;">Complaint Summary</p>
                  </td>

                  <td data-label="Complaint DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e700 ">
                    <p style="margin-bottom:0;">Complaint Summary</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Public Complaint DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e694 ">
                    <p style="margin-bottom:0;">Description</p>
                  </td>

                  <td data-label="Complaint DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e700 ">
                    <p style="margin-bottom:0;">Description</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Public Complaint DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e694 ">
                    <p style="margin-bottom:0;">First Name</p>
                  </td>

                  <td data-label="Complaint DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e700 ">
                    <p style="margin-bottom:0;">First Name</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Public Complaint DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e694 ">
                    <p style="margin-bottom:0;">Is Reporter Confidential</p>
                  </td>

                  <td data-label="Complaint DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e700 ">
                    <p style="margin-bottom:0;">Is Reporter Confidential</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Public Complaint DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e694 ">
                    <p style="margin-bottom:0;">Last Name</p>
                  </td>

                  <td data-label="Complaint DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e700 ">
                    <p style="margin-bottom:0;">Last Name</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Public Complaint DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e694 ">
                    <p style="margin-bottom:0;">Public Complaint ID</p>
                  </td>

                  <td data-label="Complaint DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e700 ">
                    <p style="margin-bottom:0;">Complaint Id</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Public Complaint DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e694 ">
                    <p style="margin-bottom:0;">Reporter Address</p>
                  </td>

                  <td data-label="Complaint DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e700 ">
                    <p style="margin-bottom:0;">Reporter Address</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Public Complaint DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e694 ">
                    <p style="margin-bottom:0;">Reporter Organization</p>
                  </td>

                  <td data-label="Complaint DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e700 ">
                    <p style="margin-bottom:0;">Reporter Organization</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Public Complaint DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e694 ">
                    <p style="margin-bottom:0;">Status</p>
                  </td>

                  <td data-label="Complaint DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e700 ">
                    <p style="margin-bottom:0;">Complaint Status</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Public Complaint DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e694 ">
                    <p style="margin-bottom:0;">Subject</p>
                  </td>

                  <td data-label="Complaint DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e700 ">
                    <p style="margin-bottom:0;">Subject</p>
                  </td>

                </tr>
              </tbody>
            </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col>
                <col>
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29081e920">
                    <p style="margin-bottom:0;">Regulatory Code DLO Field</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29081e926">
                    <p style="margin-bottom:0;">Regulatory Code DMO Field</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Regulatory Code DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e920 ">
                    <p style="margin-bottom:0;">Description</p>
                  </td>

                  <td data-label="Regulatory Code DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e926 ">
                    <p style="margin-bottom:0;">Description</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Regulatory Code DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e920 ">
                    <p style="margin-bottom:0;">Regulatory Code ID</p>
                  </td>

                  <td data-label="Regulatory Code DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e926 ">
                    <p style="margin-bottom:0;">Regulatory Code Id</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Regulatory Code DLO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e920 ">
                    <p style="margin-bottom:0;">Subject</p>
                  </td>

                  <td data-label="Regulatory Code DMO Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e926 ">
                    <p style="margin-bottom:0;">Subject</p>
                  </td>

                </tr>
              </tbody>
            </table>

## Build Hybrid Search Indexes for Case, Public Complaint, and Regulatory Code

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29081e1010">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e1010 ">To create a search index:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e1010 ">Data Cloud Admin permission set</td>

            </tr>
          </tbody>
        </table>

1. From the App Launcher, find and select **Data Cloud**.
2. Select the **Search Index** tab, and then click **New**.
3. Select **Advanced Setup**, and click **Next**.
4. Select **Hybrid Search** as the search type.
5. Select Case as the source object, and click **Next**.
6. Click **Manage Fields**.
7. Select the Case Subject and Description fields for chunking, and then click **Save**.
8. Select **Passage Extraction** as the chunking strategy, and click **Next**.
9. Select the **E5 Large V2 Embedding Model for vectorization**, and click **Next**.
10. Add **Closed** as the selected field for filtering, and click **Next**.
11. Click **Next** to skip adding a ranking factor.
12. Review the search index configuration and save your changes.
13. Similarly, create a search index for Public Complaint and Regulatory Code.
    
    For Public Complaint, select the Complaint Keyword field for chunking, and select Status field for filtering. For Regulatory Code, select the Description field for chunking, and don't select a field for filtering.

## Create Search Retrievers

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29081e1187">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e1187 ">To create a search retriever:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e1187 ">Data Cloud Admin permission set</td>

            </tr>
          </tbody>
        </table>

1. From the App Launcher, find and select **Data Cloud**.
2. On the AI Models (formerly Einstein Studio) tab, select **Retrievers**, and click **New Retriever**.
3. Select Individual Retriever as the retriever type, and click **Next**.
4. Select **Data Cloud** as the data source for the retriever.
5. Search for and select **Complaint** as the data model object.
6. Select the search index that you created for the Complaint object, and click **Next**.
7. Configure a filter condition.
    1. Select **Filter Documents to Return**.
    2. In Field, select **Status**.
    3. In Operator, select **Equal To**.
    4. Enter and add Resolved as the value.
    5. Click **Next**.
8. Configure Retriever Results.
    1. Enter the number of results the retriever returns.
    2. In Field Name, select **Direct Attributes** | **Complaint** | **Complaint Id**. The field label is automatically populated.
    3. Click **Next**.
9. Review and save the retriever.
    1. Review the retriever configuration, and click **Save**.
    2. Enter a name, such as Resolved Complaint Retriever, and an optional description.
    3. Save your changes.
10. Create additional retrievers by repeating the procedure with the details provided below.
    - Unresolved Complaint Retriever: Use the Complaint object with the filter condition Status not equal to Resolved.
    - Case Retriever: Use the Case object with the filter condition Closed equal to False.
    - Regulatory Code Retriever: Use the Regulatory Code object without a filter condition.

## Update Prompt Templates to Use the Hybrid Search Retrievers

Update the prompt templates that agent actions call to find similar complaints, find similar unresolved complaints, find similar cases, and get relevant regulatory codes to use the hybrid search retrievers that you created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29081e1446">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e1446 ">
                <p style="margin-bottom:0;">To manage prompt templates:</p>
              </td>
              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29081e1446 ">
                <p style="margin-bottom:0;">Prompt Template Manager permission set</p>
              </td>
            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Prompt, and then select **Prompt Builder**.
2. Find and select **Find Similar Complaints**.
3. Click **Save As**, and select **Save as a New Version**.
4. Select and delete the text REPLACE\_RETRIEVER\_HERE.
5. Click **Insert Resource**.
6. Select **Einstein Search** | **Complaint** | **Resolved Complaint Retriever**.
7. In Template Settings, configure the search parameters for the retriever.
    1. In Search Text, select **Public Complaint** | **Complaint Keyword**.
    2. In Output Fields, select **Complaint Id**.
8. Save and activate the prompt template.
9. Similarly, update the Find Similar Unresolved Complaints prompt template to use Unresolved Complaint Retriever. Select **Public Complaint** | **Complaint Keyword** as the search text, and **Complaint Id** as the output field.
10. Then, update the List IDs of Similar Cases prompt template to use Case Retriever. Select **Case** | **Complaint Keyword** as the search text, and **Case Id** as the output field.
11. Finally, update the Get Relevant Regulatory Codes prompt template to use Regulatory Code Retriever. Select **Public Complaint** | **Complaint Keyword** as the search text, and **Regulatory Code Id** as the output field.