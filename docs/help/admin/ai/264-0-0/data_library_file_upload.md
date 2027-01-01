---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04372635172fa6a9cacdba987048e0904ee732fbe52c7a18de1bd664b9130039
title: Use Uploaded Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/data_library_file_upload.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.data_library_file_upload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 018a4d61798bb804049eb73e81ba23c269c73bb4c20370c7547a94526725c472
description: Select the files to upload for your data library to index.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Use Uploaded Files

Select the files to upload for your data library to index.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d167027e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167027e69 ">To set up Agentforce Data Libraries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167027e69 "><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&amp;type=5&amp;language=en_US" target="_blank">Data Cloud admin </a> AND <a href="https://help.salesforce.com/s/articleView?id=platform.admin_userperms.htm&amp;type=5&amp;language=en_US" target="_blank">System Administrator</a> permissions.</td>

          </tr>
        </tbody>
      </table>

To use Agentforce Data Libraries, you must have Data 360 [set up](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US&type=5). Data libraries consume Data 360 credits.

1. To configure a data library based on your files, from Agentforce Data Library Setup, select **Add Data**, and **Upload Files**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)
    
    Note
    
    A data library supports knowledge articles, file uploads or custom retrievers as a data source. After you select a library's data source, you can't change it later.
2. When you create a file-based data library, we automatically apply advanced processing tools. Advanced processing uses Intelligent Context to create an optimal search index and retrieval pipeline for your data. Files are evaluated to determine the best indexing configuration.
    
    ![The Intelligent Context toggle turned on.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agentforce_data_library_toggle.png)
    
    Intelligent Context uses additional data credits. For more rate information see [Data 360 Billable Usage Types](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5&language=en_US). To turn it off, click the **Intelligent Context** toggle on the library's settings page. This may lower retrieval accuracy for tables and infographics. After you save the library, you can’t turn Intelligent Context on or off later.See [Intelligent Context in Data 360.](https://help.salesforce.com/s/articleView?id=data.c360_a_intelligent_context.htm&type=5&language=en_US)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)
    
    Note Data Cloud One orgs don't support advanced processing using Intelligent Context.
3. To add files, click **Add Data**, select your files or drag files directly into the upload box, and click **Save**. You can upload up to 1,000 files per library. Text and HTML files can be up to 4MB, and PDF files can be up to 100 MB. You can see each file's status transition from Uploading, Uploaded, Indexing, to Indexed.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)
    
    Important Keep the data library setup page open while your files are uploading. Navigating away before the upload completes will cause it to fail.
    
    ![The upload file component.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/data_library/data_library_file_upload_modal.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)
    
    Note When you first create a data library, Data 360 creates the required data lake and data model objects before your files begin uploading. This one-time setup introduces a short delay, while subsequent uploads to the same library start right away.
4. After you save, monitor your data library's progress from the status card in Setup. As your library builds, the status card updates at each stage, from creating the data structures that store and organize your files, to building a search index, configuring a retriever, and finally chunking and indexing your content for retrieval.
    
    ![The status of a data library as it builds with object links.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/data_library/data_library_status.png)
    
    Tracking each stage lets you verify the library is progressing correctly and identify exactly where to troubleshoot if something stalls. Each completed stage links directly to its underlying Data Cloud object in Data 360, where you can inspect and manage the full data pipeline.
5. While the library builds, its status changes to 'In Progress' and it can't be used. Build time can take from a few minutes to several hours, and depends on the number and size of your files. To remove files in your library, delete the files you want to remove, add any new files, and click **Save**. When you add files to a data library, the search index associated with the data library is updated with the new files.

When the status updates to 'Your data library is ready to use!' your content is available and your agents can start using it with confidence.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note

Get programmatic access to data libraries through the [Agentforce Data Library connect API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_adl.htm).