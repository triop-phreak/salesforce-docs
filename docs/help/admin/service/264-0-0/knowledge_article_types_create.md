---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed471111729c7dbde2269a99eacf786c7ce83f91124ac2cdef5cf5f007c2224c
title: Create Article Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_article_types_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_article_types_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e281dbacd214bf86e3117c472287c443476aba29e94f910e2516770f714a1310
description: An article type controls how an article displays and what type of information of fields are included.
products:
  - Service Cloud
release: "264"
---
# Create Article Types

An article type controls how an article displays and what type of information of fields are included.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d159155e56">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159155e56 ">To create, edit, or delete article types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159155e56 ">
              <p>Customize Application</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Manage Salesforce Knowledge</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Before support reps can access article types, you must set object permissions for article types.

1. From Setup, enter Knowledge Article Types in the Quick Find box, then select **Knowledge Article Types**.
2. Click **New Article Type** or edit an existing article type.
3. Enter the article types details
    
     
    | Field | Description |
    | --- | --- |
    | Label | A name used to refer to the article type in any user interface pages. |
    | Plural Label | The plural name of the object. If you create a tab for this object, this name is used for the tab. |
    | Gender | If it is appropriate for your organization’s default language, specify the gender of the label. This field appears if the organization-wide default language expects gender. Your personal language preference setting does not affect whether the field appears. For example, if the organization’s default language is English and your personal language is French, you are not prompted for gender when creating an article type. |
    | Starts with a vowel sound | If it is appropriate for your organization’s default language, check if your label is preceded by "an" instead of "a". |
    | Object Name | (Read only) A unique name used to refer to the article type when using the Lightning Platform API. In managed packages, this unique name prevents naming conflicts on package installations. The Object Name field can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. |
    | Description | An optional description of the article type. A meaningful description helps you remember the differences between your article types when you are viewing them in a list. |
    | Track Field History | Select this option to [track the full history of an article](https://help.salesforce.com/s/articleView?id=service.knowledge_history_tracking.htm&release=264.0.0&type=5 "You can track the history of certain fields in articles. If you have history tracking enabled, open an article of that type and click Version to see a version history list. You can also set tracking for the article type and track the full history of an article and its versions. Article events are tracked for up to 18 months.") and its versions. The system records and displays field updates, publishing workflow events, and language versions for the primary article and any translations. |
    | Deployment Status | Indicates whether the article type is visible outside Setup. **In Development** means that article managers can’t choose this article type when creating articles. Only select **Deployed** after you are done creating the article type. |
4. Click **Save**.

On the article type detail page:

- In the Fields related list, [create or modify custom fields](https://help.salesforce.com/s/articleView?id=service.knowledge_fields_custom_add.htm&release=264.0.0&type=5 "Create custom fields to store information that’s important to your articles. The only standard fields provided on article types are: Article Number, Summary, Title, and URL Name. At minimum, you want to create a field where authors can write the body of the article.") as needed.
- In the Fields related list, [edit the article-type layout](https://help.salesforce.com/s/articleView?id=service.knowledge_article_layouts_create.htm&release=264.0.0&type=5 "Article-type layouts determine which fields support rep can view and edit when entering data for an article. They also determine which sections appear when users view articles. The article-type template defines the format of the article, for example whether layout sections display as subtabs or as a single page with links. You can apply a layout per profile per article type. Therefore, you can display more sensitive fields of the same article to only those support reps with the correct profile.") as needed to rearrange fields and create sections.
- In the Channel Displays related list, [choose a template](https://help.salesforce.com/s/articleView?id=service.knowledge_article_templates_create.htm&release=264.0.0&type=5 "Article types in Salesforce Knowledge require a template for each channel. The standard article-type templates—Tab and Table of Contents—specify how the sections in the article-type layout appear in the published article. For example, if you choose the Tab template, the sections defined in the layout appear as tabs when users view an article. With the Table of Contents template, sections appear on a single page with hyperlinks to each section. You can also create a custom template using Visualforce. Custom templates aren’t associated with the article-type layout.") for the Internal App, Partner, Customer, and Public Knowledge Base.

#### See Also

- [Add Custom Fields to Article Types](https://help.salesforce.com/s/articleView?id=service.knowledge_fields_custom_add.htm&release=264.0.0&type=5 "Create custom fields to store information that’s important to your articles. The only standard fields provided on article types are: Article Number, Summary, Title, and URL Name. At minimum, you want to create a field where authors can write the body of the article.")
- [Article Type Page Layouts](https://help.salesforce.com/s/articleView?id=service.knowledge_article_layouts_create.htm&release=264.0.0&type=5 "Article-type layouts determine which fields support rep can view and edit when entering data for an article. They also determine which sections appear when users view articles. The article-type template defines the format of the article, for example whether layout sections display as subtabs or as a single page with links. You can apply a layout per profile per article type. Therefore, you can display more sensitive fields of the same article to only those support reps with the correct profile.")
- [Knowledge Article Types](https://help.salesforce.com/s/articleView?id=service.knowledge_article_types_manage.htm&release=264.0.0&type=5 "Article types, such as FAQs and Tutorials, provide the format and structure to control how an article displays for each audience, known as a channel. For each article type you can create custom fields, customize the layout by adding or removing sections and fields, and choose a template for each channel. You can also create workflow rules and approval processes to help your organization track and manage article creation and publication.")
- [Salesforce Knowledge Help and Resources](https://help.salesforce.com/s/articleView?id=service.knowledge_map.htm&release=264.0.0&type=5 "Find the information you need about Salesforce Knowledge. Explore help documentation, developer documentation, and Trailhead modules.")