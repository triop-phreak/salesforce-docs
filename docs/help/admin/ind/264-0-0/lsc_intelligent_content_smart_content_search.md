---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bf267d49c8610c9e463a7ecf24a9dc619861a7c1f7b03bc383ba8b4fd57a828
title: Set Up Smart Content Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_smart_content_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_smart_content_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f216fb0389f7dce22f77d34e7460f446e61f87adbb37bc04737f71cc0cfc6508
description: Use Data 360 to create a vector search index of searchable strings from your presentation content.
products:
  - Life Sciences
release: "264"
---
# Set Up Smart Content Search

Use Data 360 to create a vector search index of searchable strings from your presentation content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, Data 360, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39350e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39350e67 ">To set up Data Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39350e67 ">Data Cloud Architect permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39350e67 ">To configure presentations and settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39350e67 ">
              <p>Life Sciences Commercial Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud Starter
                permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you set up smart content search, make sure that Data 360 is set up for your Salesforce org. See [Set Up Data 360 for Life Sciences Cloud for Customer Engagement](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_data_360_setup.htm&release=264.0.0&type=5 "Before you use the Life Sciences Data Kit, complete the basic configurations required to work in Data 360. Set up Data 360, enable the required Life Sciences Cloud for Customer Engagement features, connect Data 360 to your Salesforce CRM org, and verify the SSOT version.").

In a Data Cloud One companion connection, the home org is the Salesforce org where Data 360 runs, and the companion org is your Life Sciences Customer Engagement org. Create the data streams and the search index in the home org, and share the data space with the companion org. See [Set Up a Data Cloud One Companion Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connection_setup.htm&language=en_US).

If you upload a presentation before you set up smart content search, the presentation content isn't included in your search index. To make older content searchable, upload new versions of existing presentations.

1. [Deploy the Life Sciences Data Kit](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_deploy_data_kit.htm&release=264.0.0&type=5 "Deploy Life Sciences Data Kit to access data streams, data lake objects, and data transforms built specifically for Life Sciences use cases.").
    
    The Life Sciences Data Kit sets up the presentation data streams, data model objects (DMOs), and data lake objects (DLOs) that support smart content search.
2. In Data 360, verify that installing the Life Sciences Data Kit created these presentation data streams. If you don’t see these data streams, [create them manually](https://help.salesforce.com/s/articleView?id=data.c360_a_create_crm_data_stream.htm&language=en_US).
    
    - Presentation\_Home
    - PresentationPage\_Home
    - PresentationLinkedPage\_Home
3. [Set up file attachment ingestion](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect_content_document.htm&language=en_US) so that Data 360 can ingest the files that are attached to presentation page records and include the file content in your search index.
    
    This configuration sets up data streams and maps DLOs and DMOs to these Salesforce objects.
    
    - Content Document
    - Content Document Link
    - Content Version Home
4. In Data 360, verify that the Content Document Version data model object doesn't have a relationship to Presentation Click Stream Entry.
    
    Installing the Life Sciences Data Kit can create a relationship that prevents Salesforce from indexing file content. Remove it before you create a search index.
    
    1. Go to the Data Model tab.
    2. Find and select the Content Document Version data model object.
        
        If your org has multiple data spaces, select the Content Document Version data model object in the data space that you deployed the Life Sciences Data Kit to.
    3. Select the **Relationships** tab.
    4. If a relationship to Presentation Click Stream Entry exists, select **Edit** and deactivate or delete it.
5. If you can't deactivate or delete the relationship between the Content Document Version data model object and Presentation Click Stream Entry, or if file content still isn't indexed, undeploy the data kit and redeploy each bundle.
    1. [Undeploy the Life Sciences Data Kit](https://help.salesforce.com/s/articleView?id=data.c360_uninstall_data_kit.htm&language=en_US) from Data 360 Setup.
    2. From the Data Streams tab, [deploy the Presentation bundle](https://help.salesforce.com/s/articleView?id=data.c360_uninstall_data_kit.htm&language=en_US) from the Salesforce CRM data source.
    3. In the New Data Stream window, select the Presentation Click Stream Entry object and deselect the PresentationPageContentVer field before you deploy the bundle.
    4. If needed, deploy more bundles.
6. [Create a vector search index](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_create_vector_index_config.htm&language=en_US) by using the advanced setup option and these values. Take note of the search index configuration's API name. You need it when you configure presentation settings.
    
    When you create a search index, you define its data space. To use different data spaces for different user groups, create a separate search index for each data space.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39350e298">Page</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39350e301">Section, Field, or Button</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39350e304">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d39350e298 ">Search Type and Source Object</td>

                <td data-label="Section, Field, or Button" class="slds-cell-wrap" style="vertical-align:top;" headers="d39350e301 ">Select Search Type</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39350e304 ">Vector Search</td>

              </tr>
              <tr class="">
                <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d39350e298 ">Search Type and Source Object</td>

                <td data-label="Section, Field, or Button" class="slds-cell-wrap" style="vertical-align:top;" headers="d39350e301 ">Select Source Object</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39350e304 ">Presentation Page</td>

              </tr>
              <tr class="">
                <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d39350e298 ">Chunking</td>

                <td data-label="Section, Field, or Button" class="slds-cell-wrap" style="vertical-align:top;" headers="d39350e301 ">Select Fields to Chunk</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39350e304 ">Select at least one field to use for chunking.</td>

              </tr>
              <tr class="">
                <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d39350e298 ">Chunking</td>

                <td data-label="Section, Field, or Button" class="slds-cell-wrap" style="vertical-align:top;" headers="d39350e301 ">Include File Attachments</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39350e304 ">
                  <p>Select <strong class="uicontrol">Include File Attachments</strong>, and then select
                    <strong class="uicontrol">Content Document Version</strong>.
                  </p>
                  <p style="margin-bottom:0;">This setting makes sure that the presentation page file attachments are included in the
                    search index.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d39350e298 ">Vectorization</td>

                <td data-label="Section, Field, or Button" class="slds-cell-wrap" style="vertical-align:top;" headers="d39350e301 ">Select embedding Model</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39350e304 ">
                  <p>Select any model.</p>
                  <p style="margin-bottom:0;">The embedding model that you select affects search quality and
                    relevance.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d39350e298 ">Fields for Filtering</td>

                <td data-label="Section, Field, or Button" class="slds-cell-wrap" style="vertical-align:top;" headers="d39350e301 ">Direct Fields</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39350e304 ">
                  <p>Drag <strong class="uicontrol">Presentation Page Id</strong> to the selected fields.</p>
                  <p style="margin-bottom:0;">Don't
                    change the default field API name.</p>
                </td>

              </tr>
            </tbody>
          </table>
7. Assign and update Data 360 permission sets.
    1. If you use Life Sciences Customer Engagement and Data Cloud in the same org, assign users the Data Cloud User permission set. This permission set enable users to search within presentation content in the content library.
    2. If your Life Sciences Customer Engagement org is a Data Cloud One companion org, assign users the Data Cloud One User permission set. This permission set allows users in the companion org to access the search indexes that support smart content search.
    3. In the App Permissions for the Data Cloud Salesforce Connector permission set, make sure that the **Query Non Vetoed Files** permission is enabled.
8. In the Life Sciences Commercial app, configure presentation settings.
    1. From the Admin Console, select **Intelligent Content**, and then select **Presentation Settings**.
    2. If you created separate search indexes for different user groups, select whether to apply these settings for the entire org, for specific profiles, or for specific users.
    3. Under Search Settings, select **Use Data Cloud to search presentation content**.
    4. Enter the API name of the Data 360 search index that you created for presentations and presentation pages.
    5. Select the file types to include in your search index for presentation content.
        
        We recommend indexing HTML files. PDF files are indexed automatically.
    6. Save your changes.

#### See Also

- [Billing Considerations for Unstructured Data and Search Index](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_billing_considerations.htm&language=en_US)