---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ed1320e2127f80e57c26bfb8e8b137632579a0e585b325032154f43a08b4699
title: Set Up Optimization Request Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_optimization_request_files_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_optimization_request_files_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7536417e32b6facea959be97b18af057927d666c22f3013fe862883b416d50ae
description: Configure your Optimization Request Files settings.
products:
  - Field Service
release: "264"
---
# Set Up Optimization Request Files

Configure your Optimization Request Files settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d180626e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180626e80 ">To configure Optimization Request Files:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180626e80 ">Field Service Admin permission set AND Field Service Integration permission
              set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Optimization Request Files doesn’t support Government Cloud environments.

1. Assign users these permission sets. See [Assign Field Service Permissions](https://help.salesforce.com/s/articleView?id=service.pfs_set_profiles_perms.htm&type=5&language=en_US).
    - Field Service Admin permissions
    - Field Service Integration permissions
2. Enable Optimization Request Files.
    1. From the App Launcher, find and open the **Field Service Admin** app, and then click the **Field Service Settings** tab.
    2. Click **Scheduling** | **General Logic** and enable **Generate activity reports and retrieve optimization request files**.