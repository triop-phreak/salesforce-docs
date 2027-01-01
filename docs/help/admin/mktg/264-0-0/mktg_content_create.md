---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f70f36fcf340ec944a4f46b02ca761e2861ff73b223067431f81d337a1cf3e2b
title: Create Content in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1a28385c2bd0dc76772c3107b8fc9274c2e559664f482590a3506397f510d3a
description: From the Content tab, you can create and edit any content type. After you select a content type, a curated selection of components appears for you to choose from. You can also edit messaging content and landing pages from Flow Builder or the campaign record.
products:
  - Marketing
release: "264"
---
# Create Content in Marketing Cloud Next

From the Content tab, you can create and edit any content type. After you select a content type, a curated selection of components appears for you to choose from. You can also edit messaging content and landing pages from Flow Builder or the campaign record.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97009e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97009e52 ">To create or edit content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97009e52 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">any CMS workspace contributor
                role</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97009e52 ">To publish or unpublish content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97009e52 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">a CMS workspace contributor role
                of content admin or content manager</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Content tab, open your preferred marketing workspace. Select **Add** | **Content**, and then select a content type.
2. Select a brand to apply, or keep the default brand.
    
    If your marketing workspace admin or manager assigned a default brand to the workspace, Marketing Cloud Next automatically applies that brand.
3. Add or update the components on the canvas.
    - To add a component, drag it to the canvas where you want it to appear.
    - To update a component, select it on the canvas, and edit the content on the canvas or in the property panel. Use the undo and redo buttons as you edit, and the style tab to customize colors, layout, and other style properties.
    - To remove a component, select it on the canvas and click ![a trash can icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_content_builder_toolbar_trash_icon.png) in the toolbar.
4. Add or adjust sections and structure with layout components.
    
    Save your work as you go.
5. To use an extension, click ![Open Extensions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_content_cms_extensions_icon.png), and then select an extension from the menu.
    
    Developers can build extensions and add them to the content builder. To learn more, see [Extensions in CMS](https://developer.salesforce.com/docs/platform/cms/guide/cms-developer-guide.html).
6. Before you save, enter a descriptive API name to help you find the content in metadata deployments and packaging. These names can't be changed.
7. To review your work after you save, click **Preview** in the main toolbar.
8. To make your content available for use, publish it.

To duplicate a content record, create a copy of it from the content detail page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note When you create a copy of a marketing email that includes personalization, the copied email doesn’t include some elements.

- Dynamic content: The copied version includes the default variations of components from the original. The copied version doesn’t include other variations or the personalization point, decisions, and rules.
- Recommender data source: The copied version doesn’t include the recommender, but does include the merge fields and repeaters that use the recommender. Add the recommender to the copied version or remove all elements related to the recommender.

- **[Types of Marketing Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_types_ref.htm&release=264.0.0&type=5)**  
    Create and manage all your marketing content from your CMS workspace. You can create content such as emails, landing pages, forms, images, and SMS messages for use in marketing campaigns.
- **[Marketing Cloud Next Content Types and Statuses](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_status_ref.htm&release=264.0.0&type=5)**  
    An item’s status indicates whether the content is ready to use in a campaign. Understand what each status means and how it relates to your marketing campaigns and flows.
- **[Organize and Share Content in a Marketing Workspace](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_workspaces.htm&release=264.0.0&type=5)**  
    When you create content in Marketing Cloud Next, it’s stored in a marketing workspace. You can use the default Content Workspace for Marketing Cloud, or create additional workspaces to focus campaign assets, manage collaboration across teams, or organize content by initiatives. Delete unused workspaces that you no longer need. To keep your workspace tidy, add folders. All your workspaces are listed on the Content tab.
- **[Keyboard Shortcuts for Editing Content in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_keyboard_shortcuts.htm&release=264.0.0&type=5)**  
    Use these keyboard shortcuts to navigate the user interface as you build content.

#### See Also

- [Types of Marketing Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_types_ref.htm&release=264.0.0&type=5 "Create and manage all your marketing content from your CMS workspace. You can create content such as emails, landing pages, forms, images, and SMS messages for use in marketing campaigns.")
- [Marketing Cloud Next Content Types and Statuses](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_status_ref.htm&release=264.0.0&type=5 "An item’s status indicates whether the content is ready to use in a campaign. Understand what each status means and how it relates to your marketing campaigns and flows.")
- [Brand Your Content in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_brand.htm&release=264.0.0&type=5 "Apply a consistent look and feel, and build trust across your marketing content, while grounding the content that your Agentforce agents generate.")
- [Work with Extensions in Salesforce CMS](https://help.salesforce.com/s/articleView?id=xcloud.cms_content_editor_sidebar_extensions.htm&language=en_US)