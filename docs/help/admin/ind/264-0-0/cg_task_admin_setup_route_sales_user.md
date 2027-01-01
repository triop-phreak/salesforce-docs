---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ef1e0ab4eb057eb3ab48d5964a25f3cd42d1fb5278bb85cc81f32c793482fd4
title: Set Up a Route Sales User (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_setup_route_sales_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_setup_route_sales_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 741ec1e0c22a721060737575f3e77c12a6117aa5452eded906eb66e07ffc1915
description: Create or clone a user profile to set up a route sales user in Consumer Goods Cloud (CG Cloud). Then assign the route sales user permission set. This setup enables the user to manage and carry out retail store activities using the CG Cloud mobile app.
products:
  - Consumer Goods
release: "264"
---
# Set Up a Route Sales User (Enhanced Model)

Create or clone a user profile to set up a route sales user in Consumer Goods Cloud (CG Cloud). Then assign the route sales user permission set. This setup enables the user to manage and carry out retail store activities using the CG Cloud mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">User Permissions Needed</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To set up a route sales user profile:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">System Administrator</td>

          </tr>
        </tbody>
      </table>

Consumer Goods Cloud doesn't provide a separate user profile for route sales users out of the box. Incase you want to clone, you must have an existing user profile in the org.

- [Upload Route Sales User Persona Static Resource Data](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_upload_route_sales_user_data.htm&release=264.0.0&type=5 "When installing the Consumer Goods Cloud managed packages for the first time, upload retail execution data to Salesforce for a route sales user persona using an Apex class."). If you're upgrading to the Consumer Goods Cloud Winter ’26 managed package, upload the RetailRouteSalesData static resource files. See [Additional Steps to Upgrade Managed Packages for Winter ’26](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_static_resources_upgrade_258.htm&type=5&language=en_US).
- Verify that a custom role mapping for Route Sales User exists in Custom Role User Mapping. See [Review Custom Permission User Role Mappings](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_offline_app_custom_user_role_mapping.htm&release=264.0.0&type=5 "With custom permission user role mapping, users can access the required features or processes they need for their role on the Consumer Goods Cloud mobile app. When you install the Consumer Goods Cloud managed package, the user role mapping is done automatically for custom permissions if you run the PostInstallDemoSetupDataBatch Apex class. If you're a customer who's upgrading the managed package, the user role mapping is done when you manually upload the demo data through Static Resource files for the release.").

1. Assign the CGCloud Retail Route Sales User to the user. See [Assign Permission Sets to Managed Package Users](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_offline_app_permsets.htm&release=264.0.0&type=5 "Give users access to specific features and functions without altering the existing profiles of the users.").
2. In Sync Configuration, assign the Route Sales sync configuration to a role or directly to the user. See [Map Users, Roles, and Profiles](https://help.salesforce.com/s/articleView?id=ind.se_task_sync_map.htm&language=en_US&type=5).

The Route Sales sync configuration makes sure that the data is synced to the Consumer Goods Cloud offline mobile app. The CG Cloud offline mobile app syncs data based on ‌tracked objects, named queries, and named fetch trees mapped to the sync profile. Once the permission set and sync configuration are mapped, the user can carry out the configured retail store activities.

If necessary, change the design contract for consumption experience on the mobile app to carry out order activities.