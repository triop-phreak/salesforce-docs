---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa94256446bccbd0ace10dc01ac656662fa2fbcd00caa28e6a6cfcadec4df5fc
title: Create a Knowledge Article Library for the Applicant and Grantee Support Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_create_knowledge_library_grantseeker_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_create_knowledge_library_grantseeker_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 241d91933e2c0d28363a71d349db844dde320734b6d8dda62b08a64a502aabdb
description: Create and publish Knowledge Articles, then connect them to the Applicant and Grantee Support Agent through an Agentforce Data Library.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Create a Knowledge Article Library for the Applicant and Grantee Support Agent

Create and publish Knowledge Articles, then connect them to the Applicant and Grantee Support Agent through an Agentforce Data Library.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9448e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9448e67 ">To create and publish knowledge articles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9448e67 ">Manage Articles system permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9448e67 ">To create an Agentforce Data Library:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9448e67 ">Manage Data Libraries system permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9448e67 ">To modify an agent in Agent Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9448e67 ">Manage Bots system permission</td>

          </tr>
        </tbody>
      </table>

Complete [Set Up the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_set_up_grantseeker_agent.htm&release=264.0.0&type=5 "Create your own Applicant and Grantee Support Agent from the template and configure the agent user's permissions.") before creating a knowledge article library.

1. Create a Knowledge Data Category Group for grants.
    1. From Setup, enter Knowledge Data Category Assignments in the Quick Find box, then select **Knowledge Data Category Assignments**.
    2. Create a data category group specific to grants and add the categories you need.
        
        For example, create a group called Grants with categories for topics such as eligibility, deadlines, and reporting requirements. The agent filters its search to the categories that you specify, so use categories that match your article content.
2. Create and publish knowledge articles.
    1. From the App Launcher, open **Knowledge** and click **New**.
    2. Fill in the following fields and click **Save**.
        
        - **Title**: A descriptive name for the article.
        - **Question**: The question this article answers. This can be the same as the title.
        - **Answer**: The response the agent returns when this article is matched.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-grantmaking-264-0-0-production-enus/5747f19d-6c0a-4220-83be-54ee1f5a22ff/images/icon_important.png)
        
        Important To make the article visible to external Community users, check **Visible in Public Knowledge Base** and **Visible to Customer** while the article is still in draft mode. If you don't see these fields, they must be added to the Knowledge page layout. See [Page Layout Considerations for Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_lightning_page_layouts.htm&type=5&language=en_US). Internal platform users can access published articles without this setting.
    3. Assign the article to your grants data category group.
    4. Click **Publish**.
        
        Repeat these substeps to create other articles. Only published articles are included in the data library.
3. Create an Agentforce Data Library for Knowledge.
    1. From Setup, enter Agentforce Data Library in the Quick Find box, then select **Agentforce Data Library**.
    2. Click **New Library**, enter a name, and click **Save**.
    3. Set **Data Type** to **Knowledge**.
    4. Configure the Knowledge data settings.
        
        - **Identifying Fields**: Select **Question** and **Title**.
        - **Content Fields**: Select **Answer**.
    5. Under Knowledge settings, set the data category filter to your grants data category group and click **Save**.
    6. Wait until the data library shows **Ready** status before continuing.
        
        To check progress, go to **App Launcher** | **Data Cloud** | **Search Indexes**. Indexing takes approximately 15–20 minutes.
4. Tag the knowledge article library's data model objects for external user access.
    
    When Salesforce indexes the knowledge article library, it creates several data model objects (DMOs) in Data Cloud. You must tag these DMOs so that external Community users can access the retriever. Internal platform users are covered automatically by Salesforce's default All Data Access ruleset policy and don't require this step.
    
    1. From the App Launcher, open **Data Cloud** and click **Data Model**.
    2. Locate the following four DMOs. The first two include your library's API name. The last two are shared knowledge objects.
        
        - `KA_LibraryName_chunk_dlm`
        - `KA_LibraryName_index_dlm`
        - `Knowledge Article Version`
        - `DataCategorySelectionCustom__dlm`
    3. For each DMO, open its detail page by clicking the Object Label, click **Manage Tags**, then click **Attach Tags**.
    4. In the search box, search for and add the following tags.
        
        - `ExternalData.Visibility.Portal`
        - `ExternalData.Visibility.Public`
    5. Select **Add these tags to \[DMO name\]** and click **Save**.
    6. On the DMO Details page, click **Done**.
    7. Repeat substeps c through f for each of the remaining DMOs.
5. Grant the agent user permission to view knowledge articles.
    1. From Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
    2. Open the cloned agent user permission set you created in [Set Up the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_set_up_grantseeker_agent.htm&release=264.0.0&type=5 "Create your own Applicant and Grantee Support Agent from the template and configure the agent user's permissions.").
    3. Click **App Permissions**, then click **Edit**.
    4. Turn on **Allow View Knowledge** and click **Save**.
    5. From the same permission set, click **Data Category Visibility**.
    6. Click **Edit** and give the permission set visibility into your grants data category group, then click **Save**.
6. Update the agent to use the knowledge article library.
    1. From the App Launcher, enter Agents in the search box, then select **Agentforce Studio** and open your Applicant and Grantee Support Agent.
    2. If the agent is active, click **Deactivate**.
    3. In Agent Builder, switch to Canvas view.
    4. In the Explorer pane, under **Data**, select **Data Library**.
    5. Search for and select your knowledge article library.
    6. Click **Save** and then click **Commit Version**.
7. Test the knowledge article library.
    1. In Agent Builder, click **Preview**.
    2. Ask a question that can be answered from your Knowledge articles and confirm that the agent returns a relevant response.

After you finish setting up your content libraries, activate the agent. See [Activate the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_activate_grantseeker_agent.htm&release=264.0.0&type=5 "Commit and activate the Applicant and Grantee Support Agent so it's ready to deploy to your Grantmaking Experience Cloud site.").