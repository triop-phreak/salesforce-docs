---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56c10512e6de5eea9026ec807158f55ab85943cb23792b4d8060a3f2c3578633
title: Set Up Optimization Hub
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_optimization_hub_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_optimization_hub_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 328b3be7819cb0c0609420fac0b69141754d8f5d24cc7b339b7db2a296fe2cb5
description: Assign user permissions and add the Optimization Hub Lightning web component to the optimization request record page.
products:
  - Field Service
release: "264"
---
# Set Up Optimization Hub

Assign user permissions and add the Optimization Hub Lightning web component to the optimization request record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52869e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52869e38 ">To assign a permission set license:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52869e38 ">Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52869e38 ">To configure Optimization Hub:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52869e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Optimization Hub is available only when you’re using Enhanced Scheduling and Optimization.

1. Assign users one of these permission sets. See [Assign Field Service Permissions](https://help.salesforce.com/s/articleView?id=service.pfs_set_profiles_perms.htm&type=5&language=en_US).
    - Field Service Admin permission set
    - Field Service Dispatcher permission set
2. Add the Optimization Hub Lightning web component to the optimization request record page.
    1. From the object management settings for optimization requests, go to Lightning Record Pages.
    2. Select the Lightning record page that you want to add the Optimization Hub component to, and then click **Edit**.
    3. In Lightning App Builder, drag the Optimization Hub component onto the canvas.
        
        For an optimal view, use the Header and One Region template as the layout for Optimization Hub. See [Lightning Page Templates](https://help.salesforce.com/s/articleView?id=platform.lightning_page_templates.htm&type=5&language=en_US).
    4. If Optimization Insights is configured and added to the layout, remove it from the canvas.
    5. Save your work and activate the Lightning record page.