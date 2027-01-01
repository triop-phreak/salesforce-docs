---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db5a5b41bb33a1b5134ef00c849c1ae89e9ee8e4e2ad7a13b27eb885b37a3526
title: Create Article Types in Knowledge for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_create_article_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_create_article_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12ce57b47ca60796313acaaac310820295e08cd8aa62fc8ec9353aa49612b648
description: Article types are the first step in creating the articles used to display protocols. An article type defines the structure and the types of content an author can add to an article or a protocol.
products:
  - Health
release: "264"
---
# Create Article Types in Knowledge for Health Cloud

Article types are the first step in creating the articles used to display protocols. An article type defines the structure and the types of content an author can add to an article or a protocol.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d124993e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124993e69 ">To create, edit, or delete article types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124993e69 ">Customize Application AND Manage Salesforce Knowledge</td>

          </tr>
        </tbody>
      </table>

Health Cloud uses the power of Salesforce Knowledge to let you author and manage the article types that you use for protocols or educational articles.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note You can’t enable Salesforce Knowledge until at least one article type is created.

Before creating the article that contains a protocol, the author has to select an article type. Article types, such as protocols, FAQs, and tutorials, provide the format and structure to control how an article displays for each audience, known as a channel. For each article type, you can create custom fields, customize the layout by adding or removing sections and fields, and choose a template for each channel. You can also create workflow rules and approval processes to help your organization track and manage article creation and publication.

1. From Setup, enter Article Types in the Quick Find box, then select **Knowledge Article Types**.
2. Click **New Article Type** or edit an existing article type.
3. Enter the information for the following fields:
    
     
    | Field | Description |
    | --- | --- |
    | Label | A name used to refer to the article type in any user interface pages. |
    | Plural Label | The plural name of the object. If you create a tab for this object, this name is used for the tab. |
    | Gender | If it’s appropriate for your organization’s default language, specify the gender of the label. This field appears if the organization-wide default language expects gender. Your personal language preference setting does not affect whether the field appears. For example, if the organization’s default language is English and your personal language is French, you are not prompted for gender when creating an article type. |
    | Starts with a vowel sound | If it is appropriate for your organization’s default language, check if your label must be preceded by "an" instead of "a". |
    | Object Name | (Read only) A unique name used to refer to the article type when using the API. The Object Name field can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. |
    | Description | An optional description of the article type. A meaningful description helps you remember the differences between your article types when you are viewing them in a list. |
    | Track Field History | (Optional) Select this option to track the full history of an article and its versions. The system records and displays field updates, publishing workflow events, and language versions for the primary article and any translations. |
    | Deployment Status | Indicates whether the article type is visible outside Setup. **In Development** means that article managers can’t choose this article type when creating articles. Only select **Deployed** after you are done creating the article type. |
4. Click **Save**.
5. In the Fields section of the Article Type definition, click **New**.
6. On the New Custom Field page, select Text Area (Rich).
    
    The Rich Text Area field lets authors enter formatted text, add images, videos, and links. The fields hold up to 131,072 characters on separate lines.
7. Click **Next**.
8. Enter a field label. The field name is populated based on the field label you enter. Ensure that the custom field name is not identical to any standard field name for that object.
9. Enter any field attributes, such as Description, and click **Next** to continue.
10. Set the field-level security to determine whether the field is visible and editable or read only for specific profiles, and then click **Next**. Field-level security allows you to control which fields are visible in different channels.
11. Ensure that the field Yes, add this custom field to the layout is selected so that the rich text field is included in the page layout.
12. Click **Save** to finish or **Save & New** to create more custom fields.
13. Optionally, rearrange your custom fields on the article-type layout.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Don’t forget to grant article type permissions for each user profile needing access to protocols and articles.