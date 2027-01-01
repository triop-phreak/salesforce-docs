---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de9338ff71ca9ed52a4660e8259fc29376b32738bbb3dabb5f6b3ea6a9de1640
title: Set the Service Catalog Site Setup Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/svc_site_crm_configs.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.svc_site_crm_configs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 832dfea74603d94a321a5cd55858b9eccd5b69f02e645006893b39423defbad6
description: Several configurations are required in Setup for you to build your Service Catalog site with Experience Cloud.
products:
  - Service Cloud
release: "264"
---
# Set the Service Catalog Site Setup Configurations

Several configurations are required in Setup for you to build your Service Catalog site with Experience Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d166737e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d166737e55 ">To complete all Service Catalog Site Setup configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166737e55 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Service Catalog Builder permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Complete the Setup tasks in the order they’re listed. If you’re adding Service Catalog to an already installed and configured Experience Cloud site, only steps I and III are necessary.

#### See Also

- [_Salesforce Help_: BYO (Aura) Template](https://help.salesforce.com/s/articleView?id=experience.rss_build_your_own_pages.htm&type=5&language=en_US)
- [_Salesforce Help_: Customer Account Portal Template](https://help.salesforce.com/s/articleView?language=en_US&id=sf.rss_customer_account_portal_pages.htm&type=5)
- [_Salesforce Help_: Customer Service Template](https://help.salesforce.com/s/articleView?id=experience.rss_napili_views.htm&type=5&language=en_US)

## Configuration I: Create and Assign the Admin User Role

Set the specific permissions you must have to build the Service Catalog site.

1. [Create a user role](https://help.salesforce.com/s/articleView?id=platform.admin_roles.htm&type=5&language=en_US).
2. [Assign the user role](https://help.salesforce.com/s/articleView?language=en_US&id=sf.assigning_users_to_roles.htm&type=5).
3. [Assign the Service Catalog builder permission set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).

## Configuration II: Enable Experience Cloud for Service Catalog

Create your Service Catalog site and configure its settings.

1. [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&type=5&language=en_US).
2. Enable external user generation.
    1. From Setup, enter Digital Experiences in the Quick Find box, and then select **Digital Experiences** | **Settings**.
    2. From Settings, select **Allow using standard external profiles for self-registration, user creation, and login**.
3. [Create an Experience Cloud site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&type=5&language=en_US).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)
    
    Important Service Catalog pages and components are supported only on the Build Your Own (Aura), Build Your Own (LWR), Customer Account Portal, and Customer Service templates.
    
    Your site is created in Preview status. Stay in Setup to complete all CRM tasks before you enter Experience Builder, but keep the page open for easy access when you start building your site.

## Configuration III: Create a Service Catalog Site List View

List views show user records and details for objects. Create list views for site users to see their requests in the Service Catalog site.

1. From the App Launcher, enter Service Catalog Request, and then select **Service Catalog Request**.
2. From the Service Catalog Requests page, click ![gear](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/service_catalog/community_builder_page_properties_gear.png), and then select **New**.
3. From the New List View window, in the List Name field, enter My Service Catalog Requests.
4. Select **All users can see this list view**.
5. Save your work.

When you complete step III, your CRM setup for the Service Catalog site is complete. Proceed to [Service Catalog Site Permissions Assignments](https://help.salesforce.com/s/articleView?id=service.svc_site_permission_assignments.htm&type=5&language=en_US).