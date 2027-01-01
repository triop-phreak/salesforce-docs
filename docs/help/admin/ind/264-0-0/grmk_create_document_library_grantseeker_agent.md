---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c69117f2040b014858ef805cc46ef6855aa8c597e1137a6ff77494109f573ef
title: Create a Document Library for the Applicant and Grantee Support Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_create_document_library_grantseeker_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_create_document_library_grantseeker_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4b252ed4b97120ce0bc4a794ff8ae244947ab993eb7086e7900c7c9ce1ab4b9
description: Upload PDF files to an Agentforce Data Library so the Applicant and Grantee Support Agent can retrieve answers from your grant documents.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Create a Document Library for the Applicant and Grantee Support Agent

Upload PDF files to an Agentforce Data Library so the Applicant and Grantee Support Agent can retrieve answers from your grant documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13314e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13314e67 ">To create an Agentforce Data Library:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13314e67 ">Manage Data Libraries system permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13314e67 ">To modify an agent in Agent Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13314e67 ">Manage Bots system permission</td>

          </tr>
        </tbody>
      </table>

Complete [Set Up the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_set_up_grantseeker_agent.htm&release=264.0.0&type=5 "Create your own Applicant and Grantee Support Agent from the template and configure the agent user's permissions.") before creating a document library.

1. Create the Agentforce Data Library.
    
    If your organization supports multiple grant programs, repeat this task for each one. See the example for details on configuring the agent for multiple retrievers.
    
    1. From Setup, enter Agentforce Data Library in the Quick Find box, then select **Agentforce Data Library**.
    2. Click **Add Data**. You can either upload local files or use a custom retriever.
    3. Select a data space and name your data library.
    4. Upload your PDF files and click **Save**.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-grantmaking-264-0-0-production-enus/5747f19d-6c0a-4220-83be-54ee1f5a22ff/images/icon_important.png)
        
        Important For best results, upload PDFs with clear, well-structured content. Avoid complex, densely formatted government documents such as Notices of Funding Opportunity (NOFOs), which are difficult for the agent to process accurately due to their length and formatting. An FAQ-style document that directly addresses common grantseeker questions is ideal.
2. Wait for the data library to reach **Ready** status.
    
    After you upload files, Salesforce automatically indexes them and creates the underlying Data Cloud configurations. This process takes approximately 15–20 minutes. To check progress, go to **App Launcher** | **Data Cloud** | **Search Indexes** and wait until the search index is created and the data library shows **Ready**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-grantmaking-264-0-0-production-enus/5747f19d-6c0a-4220-83be-54ee1f5a22ff/images/icon_important.png)
    
    Important Don't connect the library to the agent until it shows **Ready** status. Using a library before indexing completes produces incomplete or missing results.
3. Tag the document library's data model objects for external user access.
    
    When Salesforce indexes the document library, it creates three data model objects (DMOs) in Data Cloud. You must tag these DMOs so that external Community users can access the retriever. Internal platform users are covered automatically by Salesforce's default All Data Access ruleset policy and don't require this step.
    
    1. From the App Launcher, open **Data Cloud** and click **Data Model**.
    2. Locate the three DMOs created for your document library. Their names follow these patterns, where LibraryName is the first 15 characters of your library's API name.
        
        - `ADL_LibraryName`
        - `ADL_LibraryName chunk`
        - `ADL_LibraryName index`
    3. For each DMO, open its detail page by clicking the Object Label, click **Manage Tags**, then click **Attach Tags**.
    4. In the search box, search for and add the following tags.
        
        - `ExternalData.Visibility.Portal`
        - `ExternalData.Visibility.Public`
    5. Select **Add these tags to \[library name\]** and click **Save**.
    6. On the DMO Details page, click **Done**.
    7. Repeat substeps (c) through (f) for each of the remaining DMOs.
4. Get the API name of the library's retriever.
    1. From Setup, enter Agentforce Data Library in the Quick Find box, then select **Agentforce Data Library**.
    2. Select your data library.
    3. In the Status section, click the **Retriever** link.
    4. Under Retriever Details, copy the **API Name**.
        
        The retriever API name follows the pattern `File_ADL_LibraryName_UniqueID`, for example `File_ADL_GrantDocuments_1Cx_l2D32f7b02d`.
5. Update the agent to use the document library retriever.
    1. From the App Launcher, enter Agents in the search box, then select **Agentforce Studio** and open your Applicant and Grantee Support Agent.
    2. If the agent is active, click **Deactivate**.
    3. Switch from Canvas view to Script view.
    4. In the **Grantseeker Assistance** subagent (1), find the **AnswersQuestionsFromDocument** (2) action and update its instruction to reference the retriever API name (3) you copied in the previous step.![Grantseeker support agent builder.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-grantmaking-264-0-0-production-enus/5747f19d-6c0a-4220-83be-54ee1f5a22ff/grantmaking/images/grantseeker_knoweldge_api_refeence.png)
    5. Click **Save**, then switch from Script view to Canvas view.
    6. In the Explorer pane, under **Data**, select **Data Library**.
    7. Search for and select your data library.
    8. Click **Save** and then click **Commit Version**.
6. Test the document library.
    1. In Agent Builder, click **Preview**.
    2. Ask a question that can be answered from your uploaded documents and confirm that the agent returns a relevant response.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-grantmaking-264-0-0-production-enus/5747f19d-6c0a-4220-83be-54ee1f5a22ff/images/icon_example.png)

Example Example: Configure the Agent Script for Multiple Grant Programs

If your organization supports multiple grant programs, update the Grantseeker Assistance subagent instructions in Script view to direct the agent to the correct retriever based on the user's question. The following example shows instructions configured for two grant programs. Replace the retriever IDs and grant names with your own.

```
subagent GrantseekerAssistance:
    label: "Grantseeker Assistance"
    description: "Answer grantseeker questions about grant programs, eligibility, application procedures, deadlines, and funding guidelines using document search and knowledge base."
    reasoning:
        instructions: ->
            | Your organization supports TWO grant programs. Use only the retriever for the grant the user is asking about:
              - Digital Equity Competitive Grant: File_Digital_Equity_Competitive_Grant_1Cx_ZZ3deff5335
              - Public Wireless Supply Chain Innovation Fund Grant: File_Public_Wireless_Supply_Chain_Innova_1Cx_ZZ393667fb8

              1. Identify which grant the user is asking about before taking any action.
                 - If the grant was named earlier in the conversation, continue using it for follow-up questions unless the user clearly switches.
                 - If the grant hasn't been identified, ask the user which grant their question is about. Do not call any action until a grant is identified.
                 - Recognize common shorthand (for example, "digital equity" for the Digital Equity Competitive Grant; "public wireless," "supply chain," or "wireless innovation" for the Public Wireless Supply Chain Innovation Fund Grant). When in doubt, ask.
                 - If the user names an unsupported grant, do not search. Tell them the two supported programs and direct them to the grants administrator for any other program.
                 - If the user asks a question that compares or spans both grants, decline politely and direct them to the grants administrator.
              2. Use the Answer Questions from Document action to search the identified grant's document retriever. Do not include the grant name in the search query — the retriever is already scoped to that grant.
              3. If the document search doesn't provide a sufficient answer, use the Answer Questions with Knowledge action to search Salesforce Knowledge articles.
              4. If neither action provides relevant information, clearly state that you couldn't find an answer and direct the user to contact the grants administrator or support team for further assistance.
              - Always provide clear, accurate, and concise answers based only on information retrieved from documents or knowledge articles.
              - Never fabricate facts, instructions, dates, requirements, or data values that aren't explicitly stated in your provided resources.
              - Never use content from one grant's retriever in an answer about the other grant.
              - When relevant, mention eligibility conditions, required documents, and next steps.
              - Confirm with the user whether the answer resolved their question.
```

To give the agent access to Knowledge articles in addition to documents, see [Create a Knowledge Article Library for the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_create_knowledge_library_grantseeker_agent.htm&release=264.0.0&type=5 "Create and publish Knowledge Articles, then connect them to the Applicant and Grantee Support Agent through an Agentforce Data Library."). Otherwise, proceed to [Activate the Grantseeker Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_activate_grantseeker_agent.htm&release=264.0.0&type=5 "Commit and activate the Applicant and Grantee Support Agent so it's ready to deploy to your Grantmaking Experience Cloud site.").