---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9d49ffd27cbeb32560279072ad55e0058f4abaae5788d17949d52917220959d
title: Launching Your Service Catalog Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/svc_site_launch.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.svc_site_launch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b18288e0b6c4d40495f82ff2ed5f4cc21580f9bd5c7429b972ab3dd387ca6a3e
description: To go live with your site to your customers and partners, set your site admin settings, and then publish and activate your site.
products:
  - Service Cloud
release: "264"
---
# Launching Your Service Catalog Site

To go live with your site to your customers and partners, set your site admin settings, and then publish and activate your site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94051e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94051e59 ">To launch your Service Catalog site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94051e59 ">Permissions and licenses associated with the Service Catalog site builder</td>

          </tr>
        </tbody>
      </table>

## Step 1: Customize Your Site

Use the provided documentation from Experience Cloud for optional ways to customize the layout, visuals, and branding of your Service Catalog site.

- [Add Style to Your Experience Builder Site with Themes](https://help.salesforce.com/s/articleView?id=experience.community_builder_theme_understanding.htm&type=5&language=en_US)
- [Assign an Audience to a Branding Set](https://help.salesforce.com/s/articleView?id=experience.networks_audiences_branding_sets.htm&type=5&language=en_US)
- [Custom Theme Layouts and Theme Layout Components](https://help.salesforce.com/s/articleView?id=experience.community_builder_theme.htm&type=5&language=en_US)
- [Customize the Theme of Your Experience Builder Site](https://help.salesforce.com/s/articleView?id=experience.community_builder_theme_customize.htm&type=5&language=en_US)
- [Update Your Experience Builder Site’s Template](https://help.salesforce.com/s/articleView?id=experience.communities_update_template.htm&type=5&language=en_US)

## Step 2: Set Your Site Administration Settings

To ensure proper administration of your site, set the proper access and security settings.

1. From Setup, in All Sites, select **Workspaces** next to the name of your Service Catalog site.
2. From Workspaces, select **Administration**.
    
    The Administration page opens.
3. Add members to your Service Catalog site.
    1. From the Administration menu panel, select **Members**.
    2. From Available Profiles, select the cloned community profile name and add it to Selected Profiles.
    3. Save your work.
4. Set your Login & Registration preferences.
    1. From the Administration menu panel, select **Login & Registration**.
    2. From the Login Page Type dropdown, under Login Page Setup, select **Experience Builder Page**.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)
        
        Tip Default Page is also available for selection per your business needs. We don't recommend selecting the other options.
    3. Ensure that **Allow employees to log in directly to an Experience Cloud Site** is selected.
    4. Save your updates.

## Step 3: Take Your Site Live

Review, save, and publish your Service Catalog site pages and components. Then, activate your site for your customers and partners.

When you publish your Service Catalog site, your site isn’t activated. Publishing only saves the work you’ve completed to build and customize your site. When you’re happy with your site, activate it to provide customers and partners access to the site.

You have the option to make your site public. That way, guest users of your site can access the site without logging in. Guest users are unauthenticated and not members of your Salesforce org.

1. [Preview your Service Catalog site](https://help.salesforce.com/s/articleView?id=experience.community_designer_preview.htm&type=5&language=en_US).
2. [Publish your Service Catalog site customizations](https://help.salesforce.com/s/articleView?id=experience.community_designer_publish.htm&type=5&language=en_US).
3. [Activate your Service Catalog site](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_activate_your_community.htm&type=5&language=en_US).
4. Optional: Make your site public.
    1. From Experience Builder, click the gear icon to open Settings.
    2. From General, under Public Access, select **Guest users can see and interact with the site without logging in**.
    3. Publish your site to save these changes.

#### See Also

- [_Salesforce Help_: Setting Up Your Service Catalog Site](https://help.salesforce.com/s/articleView?id=service.svc_site_setup_intro.htm&release=264.0.0&type=5 "Use the Service Catalog site to open your Service Catalog to your customers and partners for them to easily browse your catalog and request catalog items.")