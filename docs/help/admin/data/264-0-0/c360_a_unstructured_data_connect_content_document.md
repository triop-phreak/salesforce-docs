---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c9ef6246a1c7449dcf9902a98162494736be555f45daebcad4b2608735c26a4
title: Ingest File Attachments from Salesforce CRM Objects into Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_unstructured_data_connect_content_document.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect_content_document.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e395f81a34fceebdadceac5a9f3b0acd4b301f23bf2fb2dc14e62fa0dbe3c755
description: Use the Salesforce CRM connector to ingest into Data 360 content files such as documentation or customer support files. You can ingest content files attached to standard and custom CRM objects, including 100K of the most recently uploaded historical files and all new files going forward. Data 360 converts the content into searchable vectors for generative AI, analytics, and automation while preserving search context.
products:
  - Data 360
release: "264"
---
# Ingest File Attachments from Salesforce CRM Objects into Data 360

Use the Salesforce CRM connector to ingest into Data 360 content files such as documentation or customer support files. You can ingest content files attached to standard and custom CRM objects, including 100K of the most recently uploaded historical files and all new files going forward. Data 360 converts the content into searchable vectors for generative AI, analytics, and automation while preserving search context.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104678e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104678e69 ">To ingest content document data</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104678e69 "><a name="c360_a_unstructured_data_connect_content_document__ul_lm1_dwg_5cc"><!-- --></a>
              <ul id="c360_a_unstructured_data_connect_content_document__ul_lm1_dwg_5cc">
                <li>Permission set:<a name="c360_a_unstructured_data_connect_content_document__ul_mm1_dwg_5cc"><!-- --></a>
                  <ul id="c360_a_unstructured_data_connect_content_document__ul_mm1_dwg_5cc">
                    <li>Data 360 Architect</li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104678e69 ">Additional permissions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104678e69 ">
              <ul>
                <li><span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol"> Permission Sets</strong> | <strong class="uicontrol">Data Cloud Salesforce Connector</strong> | <strong class="uicontrol">App Permissions</strong> | <strong class="uicontrol">Content</strong> | <strong class="uicontrol">Query Non Vetoed Files</strong></span>
                  <p>If you can't locate the Content section, search “Manage Content
                    Permission” in the search bar.</p>
                </li>

                <li><span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Permission Sets</strong> | <strong class="uicontrol">Data Cloud Salesforce Connector</strong> | <strong class="uicontrol">App Permissions</strong> | <strong class="uicontrol">Allow View Knowledge</strong></span> for Knowledge attachment ingestion.</li>

                <li><span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Salesforce Files</strong> | <strong class="uicontrol">General Settings</strong> | <strong class="uicontrol">Salesforce Files Settings</strong> | <strong class="uicontrol">Enable Files to be ingested into Data 360</strong></span></li>

                <li><span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Installed packages</strong></span> and confirm that the SSOT version is 1.68 or higher.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Attach Files to Salesforce Objects: New Data Stream

If this is the first time you are creating a ContentVersion, ContentDocment, or ContentDocumentLink data stream, start with this procedure.

1. Use the Salesforce CRM connector to install the standard Content\_Bundle that deploys the Content Document, Content Version, and Content Document Link data streams.
2. Attach files to standard or custom Salesforce objects, and deploy a data stream for your desired CRM object.
3. Create a Search Index with the appropriate source and attachment DMO.

## Attach Files to Salesforce Objects: Modify Existing Data Stream

If you created the ContentVersion, ContentDocment, ContentDocumentLink data streams before July 2026, you can only ingest files that were attached to CRM objects after you created the content data streams. To ingest your historical file attachments:

1. Review the considerations below for refreshing ContentVersion data streams.
2. From the app launcher, open Data 360 (Data Cloud).
3. In Data 360, go to the **Data Streams** tab.
4. Open the ContentVersion data stream details page and click **Refresh Now**.

See [Troubleshooting](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect_content_document.htm&release=264.0.0&type=5 "Resolve search index failures caused by refreshing a ContentVersion data stream when indexes reference an Attachment DMO created before July 2026. To restore search functionality, rebuild or recreate the affected search indexes.") information for any errors.

## Set Up File Attachment Ingestion

This workflow describes the steps to follow to allow ingestion of files that are attached to Salesforce Objects.

### Step 1: Prepare Your Org and Objects

1. Identify the objects in your CRM org that have file attachments you want to ingest (for example, Account).
2. To ingest file attachments from an external CRM org, [set up an external CRM org connection to that org](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_crm_connection.htm&release=264.0.0&type=5 "A data source and data action target are automatically created for the org where you set up Data 360. To connect other Salesforce orgs, manually set up a connection."). For a [CRM home org](https://help.salesforce.com/s/articleView?id=data.c360_a_connect_salesforce_orgs.htm&release=264.0.0&type=5 "Connect your Salesforce orgs to Data 360 to ingest data from Salesforce objects for processing and unification in Data 360. Depending on the type of connection that you select, you can send back only data actions or harmonized Data 360 data. To access Data 360 data and features in your Salesforce CRM orgs, set up a Salesforce companion connection. Platform components, such as Flow, Apex, CRM, and data enrichment, can also access Data 360 data across companion orgs."), Data 360 automatically creates the connection for you.

## Step 2: Deploy a Data Stream for Your Desired CRM Object

Create or deploy a data stream for the specific CRM object (standard or custom) to which the files you want to ingest are attached (for example, Case, Opportunity). [Learn how to create a Salesforce CRM data stream](https://help.salesforce.com/s/articleView?id=data.c360_a_create_crm_data_stream.htm&release=264.0.0&type=5 "Create a data stream to begin the flow of data from a Salesforce CRM data source to Data 360 for processing and unification.").

## Step 3: Deploy the Standard Content\_Bundle

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note If you already have the Content Document, Content Version, and Content Document Link data streams, delete them first. Delete any downstream dependencies, such as search indexes or retrievers.

Install the standard Content\_Bundle to deploy the Content Document, Content Version, and Content Document Link data streams. Learn more about [installing standard data bundles powered by data kits](https://help.salesforce.com/s/articleView?id=data.c360_a_install_standard_data_bundles_powered_by_data_kits.htm&release=264.0.0&type=5 "After you create your Data 360 instance and set up your Salesforce CRM connection, you can install standard data bundles that are powered by data kits to deploy data within Data 360.").

1. From the app launcher, open Data 360 (Data Cloud).
2. In Data 360, go to the **Data Streams** tab.
3. Click **New** to create a new data stream.
4. Select data source: Salesforce CRM, and click **Next**.
5. Select the CRM org with the file attachments that you want to ingest, and click **View Bundles**.
6. Under **Standard Bundles**, select **Content\_Bundle** and click **Next**.
7. On **New Data Stream**, make sure that for each data stream on the left, all the fields are selected. You don’t need to configure any other setting.
8. Click **Next** to continue.
9. Select the relevant data space and click **Deploy**. The content data bundle deploys these three data streams for your CRM object and their inter-relationships.
10. Go to your **Data Streams** tab to confirm the relationships are created and active.
    
    Content Document: Represents documents uploaded to a library in Salesforce CRM.
    
    Content Version: Represents the specific version of a document in Salesforce CRM.
    
    Content Document Link: Represents a link to users, groups, records, or libraries that the file is shared with.

## Step 4: Create a Relationship Between the Desired CRM Object DMO and the Content Document DMO

After Data 360 deploys the three content data streams and their inter-relationships, configure the object relationship.

1. In Data 360, go to the **Data Model** tab.
2. From Data Model Objects, select the **Content Document Relationships**.
3. Open the **Relationships** tab and click **Edit**.
4. Add a new relationship row with these values.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d104678e539-option" id="d104678e543">Object</th><td style="vertical-align:top;" headers="d104678e539-desc d104678e543">Content Document Relationship</td></tr><tr class=""><th style="vertical-align:top;" headers="d104678e539-option" id="d104678e552">Field</th><td style="vertical-align:top;" headers="d104678e539-desc d104678e552">Related Item</td></tr><tr class=""><th style="vertical-align:top;" headers="d104678e539-option" id="d104678e561">Cardinality</th><td style="vertical-align:top;" headers="d104678e539-desc d104678e561">N:1</td></tr><tr class=""><th style="vertical-align:top;" headers="d104678e539-option" id="d104678e570">Related Object</th><td style="vertical-align:top;" headers="d104678e539-desc d104678e570">Data Cloud and the object that has file attachments</td></tr><tr class=""><th style="vertical-align:top;" headers="d104678e539-option" id="d104678e579">Related Field</th><td style="vertical-align:top;" headers="d104678e539-desc d104678e579">The primary key of the object that has file attachments, for example: Account Id</td></tr></tbody></table>
5. Save the new relationship.
6. Go to **Data Model** and then **Data Model Objects** and **Content Document Relationship** to ensure that a relationship exists between the object DMO (for example, Case, Opportunity, Account, or your custom object DMO) and the ContentDocumentRelationship DMO.
7. Confirm the following relationships also exist. Data 360 usually creates these relationships automatically during the Content\_Bundle deployment. If one them doesn’t exist, create it manually using these values.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d104678e615-option" id="d104678e619">Object</th><td style="vertical-align:top;" headers="d104678e615-desc d104678e619">Content Document Relationship</td></tr><tr class=""><th style="vertical-align:top;" headers="d104678e615-option" id="d104678e628">Field</th><td style="vertical-align:top;" headers="d104678e615-desc d104678e628">Content Document</td></tr><tr class=""><th style="vertical-align:top;" headers="d104678e615-option" id="d104678e637">Cardinality</th><td style="vertical-align:top;" headers="d104678e615-desc d104678e637">ManyToOne</td></tr><tr class=""><th style="vertical-align:top;" headers="d104678e615-option" id="d104678e646">Related Object</th><td style="vertical-align:top;" headers="d104678e615-desc d104678e646">Content Document</td></tr><tr class=""><th style="vertical-align:top;" headers="d104678e615-option" id="d104678e655">Related Field</th><td style="vertical-align:top;" headers="d104678e615-desc d104678e655">Content Document Id</td></tr></tbody></table>
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d104678e663-option" id="d104678e667">Object</th><td style="vertical-align:top;" headers="d104678e663-desc d104678e667">Content Document</td></tr><tr class=""><th style="vertical-align:top;" headers="d104678e663-option" id="d104678e676">Field</th><td style="vertical-align:top;" headers="d104678e663-desc d104678e676">Last Published Version</td></tr><tr class=""><th style="vertical-align:top;" headers="d104678e663-option" id="d104678e685">Cardinality</th><td style="vertical-align:top;" headers="d104678e663-desc d104678e685">ManyToOne</td></tr><tr class=""><th style="vertical-align:top;" headers="d104678e663-option" id="d104678e694">Related Object</th><td style="vertical-align:top;" headers="d104678e663-desc d104678e694">Content Version</td></tr><tr class=""><th style="vertical-align:top;" headers="d104678e663-option" id="d104678e703">Related Field</th><td style="vertical-align:top;" headers="d104678e663-desc d104678e703">Content Version Document Id</td></tr></tbody></table>
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d104678e711-option" id="d104678e715">Object</th><td style="vertical-align:top;" headers="d104678e711-desc d104678e715">Content Document Version</td></tr><tr class=""><th style="vertical-align:top;" headers="d104678e711-option" id="d104678e724">Field</th><td style="vertical-align:top;" headers="d104678e711-desc d104678e724">ContentDocument</td></tr><tr class=""><th style="vertical-align:top;" headers="d104678e711-option" id="d104678e733">Cardinality</th><td style="vertical-align:top;" headers="d104678e711-desc d104678e733">ManyToOne</td></tr><tr class=""><th style="vertical-align:top;" headers="d104678e711-option" id="d104678e742">Related Object</th><td style="vertical-align:top;" headers="d104678e711-desc d104678e742">Content Document</td></tr><tr class=""><th style="vertical-align:top;" headers="d104678e711-option" id="d104678e751">Related Field</th><td style="vertical-align:top;" headers="d104678e711-desc d104678e751">Content Document Id</td></tr></tbody></table>

#### See Also

- [_Salesforce Help_: Map a Custom DMO](https://help.salesforce.com/s/articleView?id=data.c360_a_map_custom_data_model_objects.htm&release=264.0.0&type=5 "Data mapping relates Data Lake Object (DLO) fields to Data Model Object (DMO) fields, paving the way for unifying your source data into a single standardized Customer 360 data model.")
- [_Salesforce Help_: Create a Search Index](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_create_vector_index_config.htm&release=264.0.0&type=5 "When you create a vector search index configuration for a data model object, Data 360 breaks up the referenced data into semantically related chunks and generates searchable vectors. Your RAG and agent workflows use these vectors to find and return semantically similar items when they run queries. To get more granular control over your search index configuration, use the advanced setup, which guides you through each step of the process.")
- [_Salesforce Help_: Map Unstructured Data](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect_content_data_mappings.htm&release=264.0.0&type=5 "Content data streams enable you to upload and ingest files that you’ve attached to Knowledge objects. Manually map the listed fields of the Content Document and Content Document Link objects to DMOs in Data 360.")

## Step 5: Create Search Index with Advanced Setup

If you create the content data streams without an accompanying search index, Data 360 ingests only file metadata. To trigger file ingestion, create a search index. After you create it and select the correct attachment data model, Data 360 automatically detects and ingests historical file attachments in reverse chronological order (newest first).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note For existing search indexes, Data 360 doesn't ingest the historical file attachments. To ingest historical file attachments, [rebuild the search index](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_rebuild_search_index.htm&language=en_US).

1. From Data 360, open the **Search Index** tab and click **new** to create a new search index.
2. Click **Advanced Setup**, and then click **Next**.
3. Under **Select Search Type**, select **Vector Search** or **Hybrid Search**.
4. Select the relevant data space and the source data model object (DMO) where your file attachments reside.
5. On **Select Fields to Chunk**, click **Include File Attachments**.
6. Select the ContentDocumentVersion DMO, and click **Save**.
7. Configure other settings as needed and save the Search Index.
    
    After you create a search index, Data 360 immediately starts to ingest and index file attachments to make the contents available in the search index. To validate that Data 360 ingested and indexed your files, you can query the Chunk DMO via Query Editor and then confirm you see relevant chunks from your files.
    
    Data 360 refreshes the data as described in [Data Refresh Process for Extraction](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_data_refresh_process_for_extraction.htm&release=264.0.0&type=5 "Data refreshes have two phases: full refresh, which replaces all destination data, and incremental refresh, which updates data between full refresh runs. You can perform both full and incremental refresh on demand. Learn about the different refresh scenarios, and the special behavior of ContentVersion and Knowledge_kav objects."). New files are included in this incremental ingestion. Data 360 captures any new file attachments or deleted files as events from the data streams.

## Troubleshoot Search Index Failures for ContentVersion Data Streams

Resolve search index failures caused by refreshing a ContentVersion data stream when indexes reference an Attachment DMO created before July 2026. To restore search functionality, rebuild or recreate the affected search indexes.

1. From the **App Launcher**, open **Data 360** (Data Cloud).
2. Go to the **Search Indexes** tab, and review the creation date for each index
3. For each index created **before** July 2026, open the details page and rebuild the index. Optionally, you can delete the search index and create a new one.
4. Go to your ContentVersion data stream, and select **Refresh Now**. When the refresh completes, Data 360 ingests your historical CRM file attachments and restores search indexing.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Storage of file attachments and creation of search indexes are billable events. Learn more about [Data 360 pricing](https://www.salesforce.com/data/pricing/).