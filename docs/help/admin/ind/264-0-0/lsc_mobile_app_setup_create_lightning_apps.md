---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 498bc16117e021939c26eec75376e18925c8ae2fea32d260a0ec67df27cf89da
title: Create Lightning Apps for Life Sciences Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_mobile_app_setup_create_lightning_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_lightning_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7636d6d2aea411a41c3611ab6d4c34ab4842e9cbe067f813d9e11acf14c6c718
description: Help your field users work more efficiently by creating Lightning apps that are customized to specific user profiles in your Salesforce org.
products:
  - Life Sciences
release: "264"
---
# Create Lightning Apps for Life Sciences Cloud

Help your field users work more efficiently by creating Lightning apps that are customized to specific user profiles in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d253704e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d253704e66 ">To create Lightning apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d253704e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d253704e66 ">To view apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d253704e66 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d253704e66 ">To manage apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d253704e66 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

Profiles define how users access objects and data, and determine the actions they can perform while using the app. Create user profiles for each persona and assign users accordingly. See [Create Custom Profiles for Customer Engagement Users](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_create_custom_profiles.htm&language=en_US).

## Create a Lightning App Using the App Manager

Use App Manager to create multiple Lightning Apps for specific user profiles as needed. For example, it includes standard Salesforce profiles or custom profiles you create.

1. From Setup, in the Quick Find box, find and select **App Manager**.
2. Click **New Lightning App**.
3. Move **Health Cloud Starter**.
4. Enter the name of the app.
    
    The API name is automatically populated.
5. If necessary, enter a description.
    
    The app description displays alongside the icon in the App Launcher. Make sure that the description is meaningful to your users.
6. For the App’s branding, if necessary, set its primary color and add a logo.
7. Click **Next**.
8. In the Add Options section.
    1. Select the type of navigation as Standard.
        
        This field supports: Standard and Console.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note Standard navigation doesn’t support the Tabs component on the home page. Console navigation isn’t supported in the Life Sciences Cloud Mobile app.
    2. Select which form factors your app is available for: Desktop and Phone, Desktop, or Phone.
    3. If necessary, select which Setup experience to show as the first item in the Setup menu for this app.
        
        - Disable end user personalization of nav items in this app
        - Disable temporary tabs for items outside of this app
        - Use Omni-Channel sidebar
9. In the Utility Items section, give your users quick access to productivity tools and add background utility items to your app.
    1. Click **Add Utility Item**.
    2. Search for and select **Territory Switcher**, and then click **Next**.
10. In the Navigation Items section, select the items you want to include in the app, then click **Next**.
    
    - LSC4CE Accounts (mandatory for Territory Switcher)
    - LSC4CE Calendar (recommended)
    - Intelligent Content (recommended)
    - Visits (recommended)
    - Add persona-specific items (for example, Account Plans for KAMs)
11. Select the user profile that can access this app.
12. Save your changes.
    
    Similarly, you can create multiple Lightning apps and assign these apps to specific user profiles in your Salesforce org.

## Configure Page Layouts Using the Lightning App Builder

Use the Lightning App Builder to customize page layouts (Home or Record Pages) that enable field-level customization for different profiles.

1. From Setup, in the Quick Find Box, find and select **Lightning App Builder**.
2. Click **New**.
3. Select the page type, then click **Next**.
    
    For example, Home Page or Record Page. If you select Home Page, set the custom home page as both App and Profile default. Setting App default only may not cause the org default to override your selection.
4. Enter a label, and click **Next**.
    
    The label can be up to 80 characters.
5. Select a page template and click **Done**.
6. Drag the components that you want onto the page.
7. Click each component on the page to configure its properties.
8. Save your changes.
9. Assign and activate app pages as needed by the user profile.
    
    See [Activate Your Lightning App Page](https://help.salesforce.com/s/articleView?id=platform.lightning_page_getting_into_salesforce1.htm&language=en_US).
10. Generate a metadata cache.