---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a839efe5b9129a01bc7da22336f97570c60e1034c8c8ae74829aec8641769208
title: Create and Manage a Landing Page in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_lp_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_lp_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ecc85de825560760b1bd51575fb5eecc9580974387670111354c3c39aa01452
description: A landing page can provide introductory information, inform people about your brand, or host a form to gather prospect details.
products:
  - Marketing
release: "264"
---
# Create and Manage a Landing Page in Marketing Cloud Next

A landing page can provide introductory information, inform people about your brand, or host a form to gather prospect details.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32606e52">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32606e52 ">To create or edit content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32606e52 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">any CMS workspace
                contributor role</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32606e52 ">To publish or unpublish content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32606e52 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">a CMS workspace contributor
                role of content admin or content manager</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32606e52 ">To author with AMPscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32606e52 ">
              <p>The previous permissions</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">the AMPscript Author permission</p>
            </td>

          </tr>
        </tbody>
      </table>

To fetch CRM records by using the Salesforce Record data provider or the Query data provider, give the E360 Web Integration User permission to each object that you want to use.

- From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
- Click **E360 Web Integration User**.
- Click **Object Settings**, and then select the object, such as **Contacts**.
- Select **Read** under Object Permissions.
- Under Field Permissions, select **Read Access** for the fields that you want to use.
- Save your changes.

Not sure where to start? Check out these [basics for creating content](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_create.htm&release=264.0.0&type=5 "From the Content tab, you can create and edit any content type. After you select a content type, a curated selection of components appears for you to choose from. You can also edit messaging content and landing pages from Flow Builder or the campaign record.").

Where your landing page is hosted depends on how you build it.

- Landing pages built with components or a template are hosted on Marketing Landing Pages, an Experience Cloud site that Salesforce sets up for you automatically. This site holds content only and rarely needs edits.
- Landing pages and forms built in code view are hosted on your Marketing Site. To manage the site, open the Marketing app, select **Marketing Sites**, and then open **Default Marketing Site**.

See [Manage a Marketing Site](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_marketing_site_manage.htm&type=5&language=en_US).

- To use a language other than the default on the Marketing Landing Pages site, have a content admin add the language to the site and republish the landing page. See [Multilingual Sites](https://help.salesforce.com/s/articleView?id=experience.community_builder_multilingual_overview.htm&type=5&language=en_US).
- If you have trouble viewing a published landing page on the web, take these steps.
    - For a page on the Marketing Landing Pages site, work with your Salesforce admin to check whether login IP ranges limit access. See this [Knowledge Article](https://help.salesforce.com/s/articleView?id=005315909&type=1&language=en_US).
    - For a page on your Marketing Site, open the Marketing Sites tab, select **Default Marketing Site**, and review the Security settings. Confirm that the CSP Security Level and the Trusted Sites list allow the page's external resources, such as scripts, fonts, images, and tracking pixels.

## Create a Landing Page

Before you create a landing page, decide whether to include a form. To include a form on your landing page, create the form first, and then create its landing page. A draft form and landing page are available as part of a Signup Form campaign.

Before you personalize your landing page with merge fields, review and manage its [data sources](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_data_sources.htm&release=264.0.0&type=5 "To embed personalized data in your marketing content, add a data source. A data source represents an object or element from your org that contains fields and data. After you select a data source, its fields and attributes are available to use in merge fields, expressions, repeater components, and dynamic content.") [data sources](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_data_sources.htm&language=en_US).

1. Create a landing page.
    1. From the Campaigns tab, create a Signup Form campaign. Then, on the campaign record, open the related landing page and click **Edit**.
    2. From the Content tab, open your marketing workspace, and then, select **Add** | **Content** | **Landing Page**.
2. Click **Create**.
3. Select the creation method.
    - [Create a landing page with components or a template](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_lp_create.htm&release=264.0.0&type=5 "Build a landing page from an existing design, or by adding or moving components on the canvas to create the layout that you want.").
    - [Create a landing page in code view](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_lp_create.htm&release=264.0.0&type=5 "You can build a landing page in code view by writing or pasting your own HTML and CSS. A live preview updates as you type, and you can save, preview, and publish the page without leaving the editor.").
4. To improve your landing page’s visibility in search engine results, [configure its SEO properties](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_lp_create.htm&release=264.0.0&type=5 "To improve your landing page’s visibility in organic search results, define search engine optimization (SEO) properties, such as the title, description, and head tags.").
5. Save your changes, and then [preview your landing page](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_lp_create.htm&release=264.0.0&type=5 "To see your landing page the same way it appears to the public, preview it from the content detail page or the editor. You can preview landing pages on the Marketing Landing Pages site if you're a site contributor to that site. When you preview your landing page, also review any attached forms. When you preview your landing page, also review any attached forms.").
6. To give your landing page a more relevant or specific URL, edit its URL alias.
    
    By default, the alias is based on the landing page title and content key. After you publish the landing page, you can't change the URL alias.
    
    1. Exit the content builder and open the landing page record.
    2. Open the URL tab and edit the URL alias.
7. Publish the landing page.
    
    Publishing a landing page activates its URL aliases. When you publish a landing page that contains a form, the form is published, and the flow related to the form is activated.
8. Test the page and, optionally, review its consent banner. From the landing page record, select the URL tab, and click the Public URL.

## Create a Landing Page with Components or a Template

Build a landing page from an existing design, or by adding or moving components on the canvas to create the layout that you want.

1. Select the creation method.
    - To start from an existing design, click **Select a Template**, and select the template you want to use.
    - To start designing your own landing page, click **Use Components**, and then add or move components on the canvas to create the layout you want.
2. To personalize your landing page, select a component on the canvas, and click **{ }** or **Add Merge Field**. The merge field picker lists every data source that a read data provider can access—data graphs, marketing objects, and Prospect. Fields are namespaced by data source, such as `$recipient.FirstName`, `$Storefront_DG.StoreName`, `myObject__mo.FieldName`, and `prospect.Company`.
    1. To insert a value from the page viewer’s unified profile, such as their first name, select the recipient data graph and choose a field from Primary Objects.
    2. To insert reference data, such as a product catalog detail, add a lookup data provider for that data source and specify a single-attribute filter to match the current recipient.

## Create a Landing Page in Code View

You can build a landing page in code view by writing or pasting your own HTML and CSS. A live preview updates as you type, and you can save, preview, and publish the page without leaving the editor.

1. On the Content tab in a marketing workspace, click **Add | Content | Create with HTML**.
2. Click **Select**.
    
    The editor opens with a blank canvas and the Code View tab.
3. On the Code View tab, enter or paste your HTML and CSS.
4. On the Settings tab, complete these steps.
    1. In the Details section, add a Title for your landing page. This title appears in search results and in the user's browser tab.
    2. In the SEO section, add a mandatory Public Page Title. To improve your landing page's visibility in organic search results, define other properties. For more information, see [SEO Page Properties for Landing Pages in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_lp_seo.htm&type=5&language=en_US).
5. Save your changes.
6. To make your page available to the public, click **Publish**.
    
    The Publish Content window appears.
7. In Select translations and related content to publish, review what's included and click **Next**.
8. Click **Next** to continue, and then click **Publish Now**.
    
    The page is published, and the toolbar shows Unpublish in place of Publish.

## Unpublish a landing page

After you unpublish a landing page, your site visitors can no longer access the public URL or the URL alias. When you unpublish a landing page, it reverts to a draft state and can be republished later.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_important.png)

Important Before you unpublish, to prevent a 404 error for visitors, set up a redirect URL on the landing page record to send site visitors to a different URL.

Unpublish the landing page, in one of these ways.

- From the workspace content list, open the landing page, and then click **Unpublish**.
- From the workspace content list, click a row action menu, and then select **Edit | Unpublish**.

## Manage the page URL

1. Open the landing page record from your marketing workspace.
2. On the URL tab, choose an action.
    - Copy the public URL and open it to test the page.
    - View the URL alias and its status, such as Active.
    - Click **Deactivate URL Alias** to deactivate the alias.
    - Click **Add URL Redirect** to redirect visitors.
    - Include the page in campaign reports. Under Add Landing Page to Campaign Report, search for a campaign, and then click **Add to Campaign**.

## Configure SEO Settings

To improve your landing page’s visibility in organic search results, define search engine optimization (SEO) properties, such as the title, description, and head tags.

For details on editable properties, see [SEO Page Properties for Landing Pages](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_lp_seo.htm&release=264.0.0&type=5 "To improve search engine optimization (SEO), use head tags to add structured data to your landing page. Including structured data provides more control over how your landing page and its information looks in search results.").

1. On the landing page content detail page, click **Edit**.
2. Click **SEO**.
3. Enter a public page title that appears in search results and in the user’s browser tab.
4. To control which page details appear in the search results, enter a description.
    
    If SEO indexing is enabled and this field is blank, the search engine results show the first text that the search engine finds on the page.
5. To configure structured data, enter head tags.
6. To improve a landing page’s visibility in search engine results, click **SEO**, and then select **Let search engines index this page**.
7. Save your work, and publish the landing page.

## Preview a Landing Page

To see your landing page the same way it appears to the public, preview it from the content detail page or the editor. You can preview landing pages on the Marketing Landing Pages site if you're a site contributor to that site. When you preview your landing page, also review any attached forms. When you preview your landing page, also review any attached forms.

Merge fields are unresolved in the landing page preview. If your landing page references an image at an external URL, make sure that domain is added to your trusted URL list in Setup. Otherwise, the image can't load correctly.

1. Open the preview window.
    - When editing your landing page, in the main toolbar, click **Preview**.
    - From the landing page content detail page, click **Preview**.
2. To see your landing page in a different view mode, such as desktop or mobile, select an option in the Preview Device menu.
3. To preview personalized content, select a segment and a sample visitor.
    
    When these fields are empty, the preview shows default variations and fallback values for merge fields.
4. If your landing page includes forms, make sure that they display properly.
    
    To edit a form on your landing page, go to your marketing workspace and open the form in the content builder.

## Redirect a Landing Page

To redirect visitors to a specific site or URL, deactivate the URL alias and set up a redirect URL.

For more information about a page's URL types, see [URL Details for Landing Pages](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_lp_url_details.htm&release=264.0.0&type=5 "Each landing page has its own URL that accepts or redirects traffic to the page. In Marketing Cloud Next, you can edit and manage URL details such as the public URL, URL alias, and the URL redirect from the content detail page on the URL tab.").

1. Open the landing page content detail page and then click **URL**.
2. Click **Deactivate URL Alias...**.
3. Enter a redirect URL that begins with https:// and click **Deactivate**.
    
    The URL must be fewer than 2,000 characters long.

## Unpublish a Landing Page

After you unpublish a landing page your site visitors can no longer access the public URL or URL alias. To change your landing page back to draft status, hide it from other content, such as forms, and remove it from related flows, unpublish your landing page.

To redirect visitors to a specific URL, follow the steps in Redirect a Landing Page. If you don’t deactivate the alias and set up the redirect before you unpublish, visitors get directed to a generic “URL no longer exists” page.

Unpublish the landing page in one of these ways.

- From the workspace content list, open the landing page, and then click **Unpublish** on the landing page record.
- From the workspace content list, click a row action menu, and then select **Edit** | **Unpublish**.

When you unpublish a landing page, it reverts to a draft state and can be republished later. To prevent a 404 error for visitors, set up a redirect URL on the landing page record to send site visitors to a different URL.

#### See Also

- [Add Site Contributors to Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_contributors_site.htm&release=264.0.0&type=5 "To let users preview landing pages in Marketing Cloud Next as authenticated users, add contributors to the Marketing Landing Pages site. Assign the Viewer role to each contributor. Site contributors must also be site members.")
- [Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&language=en_US)