---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a29e4e4f35ba2d093f70c0833d39850c42a6cb53d1944bf609348c2ceff11d2
title: Customize the Home Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_home_page_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_home_page_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e26c186a46ba1a4873e11789ef6092e40072b5d372c1297bec9312d5924833a
description: Add your company logo to your Salesforce org. Customize the components on the home page in Life Sciences by using Lightning App Builder.
products:
  - Life Sciences
release: "264"
---
# Customize the Home Page

Add your company logo to your Salesforce org. Customize the components on the home page in Life Sciences by using Lightning App Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85035e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85035e66 ">To set up the home page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85035e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85035e66 ">To create and save Lightning pages in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85035e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. To define your brand’s unique identity within Salesforce, create a custom theme and add your company's logo.
    
    Logos are supported only on the desktop site.
    
    1. From Setup, in the Quick Find box, search for and select **Themes and Branding**.
    2. Select **New Theme**.
    3. Under Images, select your organization's logo.
    4. Save your changes and activate the theme.
2. Customize the components on the home page.
    1. From Setup, in the Quick Find box, search for and select **Lightning App Builder**.
    2. Edit a home page, or create one by using the Standard Home Page template.
        
        Life Sciences supports only the Standard Home Page template. The Life Sciences Cloud mobile app shows only the components in the main region and doesn't show components in the sidebar. Most components fill the entire page in the mobile app, but some components take up only 50% of the page. See [Home Page Components](https://help.salesforce.com/s/articleView?id=ind.lsc_home_page_components.htm&release=264.0.0&type=5 "The Life Sciences Cloud for Customer Engagement home page supports various Lightning components that help your users through their daily work.").
    3. Search for the component that you want to add, and then drag the component to the page.
    4. To add visibility rules based on the record field, device type, or other filters, click **Add Filter**.
        
        An eye icon on the component indicates that visibility rules are applied.
    5. Save your changes to the record page.
    6. Activate the home page to share it with your users. Set the home page as the org default, the app default, or assign it to specified app and profile combinations.
        
        If you activate the home page at the app level or the app and profile level, select the **Life Sciences Commercial** app.
    7. For each profile that you want to create a customized home page for, clone the default home page and customize it.

When you set up the Life Sciences Cloud mobile app, you [create an object metadata cache configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.") and [generate a metadata cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates."). The metadata cache syncs your customized home page to the mobile app.