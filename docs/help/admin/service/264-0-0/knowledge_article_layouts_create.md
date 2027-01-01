---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a29a46be6669784c9db83c8ff227edd44414a77f7c479c916f88365d2e381994
title: Article Type Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_article_layouts_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_article_layouts_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bec3d241f3f29f32fd41868459582b2178ea49a1a7d1f06a34b7d7c51d4c1c66
description: Article-type layouts determine which fields support rep can view and edit when entering data for an article. They also determine which sections appear when users view articles. The article-type template defines the format of the article, for example whether layout sections display as subtabs or as a single page with links. You can apply a layout per profile per article type. Therefore, you can display more sensitive fields of the same article to only those support reps with the correct profile.
products:
  - Service Cloud
release: "264"
---
# Article Type Page Layouts

Article-type layouts determine which fields support rep can view and edit when entering data for an article. They also determine which sections appear when users view articles. The article-type template defines the format of the article, for example whether layout sections display as subtabs or as a single page with links. You can apply a layout per profile per article type. Therefore, you can display more sensitive fields of the same article to only those support reps with the correct profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d172524e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172524e58 ">To customize the article-type layout:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172524e58 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip You can also use [field-level security](https://help.salesforce.com/s/articleView?id=service.knowledge_custom_field_fls.htm&release=264.0.0&type=5 "Field-level security lets administrators restrict readers' access to specific fields on detail and edit pages. For example, you can make a “Comment” field in an article visible for Internal App profiles but not for public Experience Cloud profiles.") to hide fields on article types. For example, if you publish the same article in the internal app and on an Experience Cloud site, you can use field-level security to hide a custom field such as Internal Comments from Experience Cloud site users.

1. From Setup, enter Knowledge Article Types in the Quick Find box, then select **Knowledge Article Types**.
2. Click the article type.
3. Scroll down to the Page Layouts related list or click the Page Layouts link at the top of the page.
4. To create a page layout, click **New** and follow the prompts. To edit an existing layout, click **Edit** and make your changes.
    
    Make your changes. The layout editor consists of two parts: a palette on the upper portion of the screen and the layout on the lower portion of the screen. The palette contains the available fields and a section element. The layout contains an Information section and space for you to add sections. By default, all custom fields are included in the Information section.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)
    
    Important If you navigate away from your article-type layout before clicking save, your changes are lost.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note The Article Number, Summary, Title, and URL Name standard fields do not display in the layout. Article Number and Summary appear in a read-only Properties section at the top of the published article. Also included in this header are the First Published, Last Modified, and Last Published fields.
    
     
    | Task | Description |
    | --- | --- |
    | Add a section | Drag and drop the section element into the palette. |
    | Change the name of a section | Click its title. You cannot rename the Information section. |
    | Remove a field from a section | Drag it to the right side of the palette or click the remove icon next to the field. |
    | Remove a section from the article-type layout | Click the remove icon next to the section name. |
    | Save your changes and continue editing the article type layout | Click **Quick Save**. |
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)
    
    Tip
    
    - Use the undo and redo buttons to step backwards and forwards, respectively.
    - Use the following keyboard shortcuts:
        - Undo = CTRL+Z
        - Redo = CTRL+Y
        - Quick Save = CTRL+S
    - To select multiple elements individually, use CTRL+click. To select multiple elements as a group, use SHIFT+click.
    - To quickly locate any item in the palette, use the Quick Find box. The Quick Find box is especially useful for article-type layouts that have large numbers of items available in the palette.
5. To assign various layouts to the article type based on a user profile, click **Page Layout Assignments**.
6. Click **Edit Assignment**.
7. Select the profile, or profiles (using SHIFT), you want to change and select the layout from the **Page Layout To Use** dropdown.

When creating multiple article type page layouts, consider the following limitations and functionality changes.

- When creating page layouts, some fields are hidden based on the support rep's license. Out of Date, Translation Completed Date, and Translation Exported Date are hidden from users who do not have a Knowledge User license or who are customer portal or partner portal users. In addition, Archived By and Is Latest Version are hidden from customer portal and partner portal users.
- Before Spring ‘16, preview pages showed the Summary field in the API that contained text values, even if they were not in the page layout. To continue displaying summary fields on preview pages, manually update your page layouts to include them.
- If you want to attach articles as PDFs to emails when solving cases, add **File Attachments** to the Selected Email Tools in the Feed View for the article type layout.
- The article edit page only shows the standard fields (Article Number, Title, URL Name, and Summary) and all the custom fields added to the layout, including the side bar fields. Other standard fields added on the page layout are ignored because they are not editable, and the custom fields are displayed in the order specified in the page layout.
- If an article type page layout doesn’t include a field with a [validation rule](https://help.salesforce.com/s/articleView?id=service.knowledge_article_type_validation.htm&release=264.0.0&type=5 "Ensure that your article content is compliant with your company standards. Create validation rules for each article type to check whether required fields have the appropriate values based on the article’s status."), you can’t create or edit an article of that article type. Make sure all page layouts assigned to the article type by profile include all fields with validation rules.
- The Communication channel layout doesn’t use the page layout to determine which Article fields are inserted into a case email. The fields that are inserted include the fields selected in the Communication Channel mapping.
- You can set up a specific profile to generate a PDF file. When sending articles as PDFs, the pdf is generated based on the sender’s profile. Therefore, the receiver might get fields they are not meant to see. Use the Use a profile to create customer-ready article PDFs on cases setting on the Knowledge settings page so the fields in PDFs come from the page layout assigned to the configured profile. Also, Field Level Security of both the sender profile and the configured profile are applied.

#### See Also

- [Create Article Types](https://help.salesforce.com/s/articleView?id=service.knowledge_article_types_create.htm&release=264.0.0&type=5 "An article type controls how an article displays and what type of information of fields are included.")
- [Knowledge Article Types](https://help.salesforce.com/s/articleView?id=service.knowledge_article_types_manage.htm&release=264.0.0&type=5 "Article types, such as FAQs and Tutorials, provide the format and structure to control how an article displays for each audience, known as a channel. For each article type you can create custom fields, customize the layout by adding or removing sections and fields, and choose a template for each channel. You can also create workflow rules and approval processes to help your organization track and manage article creation and publication.")
- [Salesforce Knowledge Help and Resources](https://help.salesforce.com/s/articleView?id=service.knowledge_map.htm&release=264.0.0&type=5 "Find the information you need about Salesforce Knowledge. Explore help documentation, developer documentation, and Trailhead modules.")