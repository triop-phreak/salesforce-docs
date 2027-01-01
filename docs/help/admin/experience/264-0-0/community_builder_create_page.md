---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4a0ef5ebdc42d2e6bb55a5718861f5299a920f8da104ada8ef733431e741fe3
title: Create Custom Site Pages with Experience Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_create_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_create_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc23c4525af7ceec37f64cc9a0bb85a058db7aabc407a76d34f299154d4f1f0b
description: To extend your Experience Builder template, create custom site pages. To get the most from your Salesforce data, add custom record detail, list, and related list pages. To display individual pieces of content along with any combination of components, use CMS content pages.
products:
  - Experiences
release: "264"
---
# Create Custom Site Pages with Experience Builder

To extend your Experience Builder template, create custom site pages. To get the most from your Salesforce data, add custom record detail, list, and related list pages. To display individual pieces of content along with any combination of components, use CMS content pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR and Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92464e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92464e82 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92464e82 ">
              <ul>
                <li>Create and Set Up Experiences AND View Setup and Configuration AND be a member
                  of the site<p>OR</p>
                </li>

                <li>View Setup and Configuration AND be a member of the site AND have appropriate
                  <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US" target="_blank">role-based site access</a>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92464e82 ">To create a site page from a preconfigured page or an installed object
              page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92464e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Your site’s pages appear alphabetically in the Pages menu. To differentiate them from standard pages, object and content pages are labeled. Other page types, such as availability pages for sites that use the Salesforce content delivery network (CDN), also show an identifying label.

![The Pages menu shows labels that identify which pages are object, content, or availability pages](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/communities_builder_page_menu_new.png)

## Create a Standard Page

Create a standard page based on a blank layout or on a preconfigured page (if available). Standard pages are the default pages that come with the Experience Builder template or that you create.

1. In Experience Builder, open the Pages menu and then click **New Page**.
2. Click **Standard Page** and then choose a layout.
    - For LWR sites, the page uses a flexible layout by default unless a custom content layout is available to choose.
    - For Aura sites, choose a fixed or a [flexible layout](https://help.salesforce.com/s/articleView?id=experience.community_builder_flexible_layout.htm&release=264.0.0&type=5 "Build highly customized pages using flexible layouts. Create and resize columns within each section, then add and stack sections to build out the page. Bring it all to life with background images and color."). Alternatively, if preconfigured pages are available for your template, choose a preconfigured page, or click **New Blank Page** to select a fixed or a flexible layout. Then click **Next**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
        
        Note For sites created with the Build Your Own (Aura) template, you can choose from several preconfigured pages to build out your site. For example, in a site where Chatter is enabled, select **Feed Detail** to create a Chatter feed page, or **Question Detail** for a page where users can post questions and answers. When you add a standard Feed Detail or Question Detail page to your site, community members can use the Share feature to include links to other sites or Chatter groups in their posts.
3. Give the page a name, specify the static portion of the page’s URL, and then provide an API Name (optional). Click **Create**.
    
    To avoid performance problems on Aura sites, you can’t specify any of these reserved words on their own as the static portion of a standard page’s URL: on, once, before, after. However, you can specify these words in combination with other words.
4. Add and configure page components on your new page.
5. Preview and publish your site.

## Create an Object Page

Create an object page that connects to your Salesforce data. When you create an object page, you actually create three new pages related to the object: a record detail page, a record list page, and a related list page. Each page provides different views and details about the object’s data. Generic object pages display record information for a Salesforce object when custom object pages don’t exist.

1. In Experience Builder, open the Pages menu and then click **New Page**.
2. Click **Object Pages** and then choose the object that you want to associate with the page.
    
    To toggle between all object pages and installed object pages, use the Show Objects dropdown menu. Installed object pages are pages that were [exported from](https://help.salesforce.com/articleView?id=community_builder_export_page.htm&type=5&language=en_US) or imported into your org. Objects for object pages that already exist on the site are not available in the Page list, while for standard pages, exported versions still appear as choices.
3. Click **Create**, and then click **Create** again if prompted.
4. Add and configure page components on your new page.
5. Preview and publish your site.

## Create a Content Page

Create a content page to display individual pieces of your Salesforce CMS content. The content types available for the page depend on what content pages you previously created for your site as well as what content types are contained in the CMS workspace connected to your site. For example, if you previously created a news content page for your site, the news content type isn’t available.

Before you create a content page, add your Experience Builder site as a channel in a Salesforce CMS workspace. This step creates the connection between your site and your CMS content. Next, ensure that all content that you want to display on your site is published in your workspace. Content must be published before you can use it on your Aura or LWR site.

1. In Experience Builder, open the Pages menu and then click **New Page**.
2. Click **CMS Content Page** and then choose a content type for the page. Click **Create**.
3. Go to your new content page to add and configure page components.
4. Preview and publish your site.

## Create a Page Variation

In Aura sites, you can use page variations to create personalized versions of the same page that are targeted to different audiences. For example, you can create region-specific variations of the Home page instead of creating two separate pages.

![Page Variations in Page Properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/communities_builder_page_menu_page_variations.png)

1. To access the Page Variations tab (1) for a page, from the Pages menu, click **![Action ellipses](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_page_properties_ellipsis.png)(2)** | **Page Settings**.
2. To duplicate an existing page variation, click **![Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_manager3.png)** | **Duplicate** (4).
    
    A copy of the page variation appears in the page variations list. To customize the name of the duplicate page variation, click **![Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_manager3.png)** | **Rename**.
3. To create a page variation, click **New Page Variation** (3) and then choose a layout.
    - To create a unique layout, click **New Blank Page**. Select a layout option then click **Next**. Give your page variation a name then click **Create**.
    - To use a preconfigured layout, select one of the available options then click **Next**. Give your page variation a name then click **Create**.
4. Add and configure page components on your new page variation.
5. [Assign the page variation to an audience](https://help.salesforce.com/s/articleView?id=experience.community_builder_page_visibilty_manage.htm&release=264.0.0&type=5 "You define an audience by selecting criteria and the conditions under which the criteria apply. After you create an audience, you can assign it to a page variation, branding set, or component. You also can assign an audience to a component variation to personalize the content that different user segments see in the CMS Collection, Navigation Menu, and Tile Menu components.").
6. Preview and publish your site.

In Aura sites, if an audience doesn't have an assigned page variation and the default page variation for the object is deleted, users see a generic record layout when they try to access the record. Generic record layouts can include record detail, record list, and record-related list pages.

#### See Also

- [Personalization with Audience Targeting in Aura Sites](https://help.salesforce.com/s/articleView?id=experience.community_builder_page_visibilty_overview.htm&release=264.0.0&type=5 "Keep your users engaged by offering personalized, relevant content that’s customized for a particular audience. To create an audience, you assemble a set of criteria that defines a user segment. You can then tailor a single site to meet the needs of multiple user segments. For example, you can present the same site with a different look and feel for each audience or show different pages, components, or data to different audiences.")
- [Add Salesforce CRM Data to LWR or Aura Sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_build_crm_data.htm&release=264.0.0&type=5 "To help your users, customers, and partners accomplish more, share Salesforce CRM data on your Experience Builder site. Aura and LWR sites have different tools for displaying CRM data.")
- [Add Salesforce CMS Content to Your Experience Builder Site](https://help.salesforce.com/s/articleView?id=experience.networks_cms_content.htm&release=264.0.0&type=5 "Use the Digital Experiences App to create, manage, and publish engaging content for your Experience Builder site. Then display your Salesforce CMS content on your Aura or LWR site using Experience Builder tools. When you use Experience Builder sites together with Salesforce CMS, you can keep your brand and content consistent everywhere the content is published.")