---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6046e2ad20d0367b23d3c5abc9d26412b6a214e4fa8b118ca84366d04e2da2c6
title: Enable Field Service Dynamic Scaling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_enhanced_optimization_dynamic_scaling_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_enhanced_optimization_dynamic_scaling_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9625b74b49a020cd696980a35088d5e2d6e5ef20e11060e7da21ce882f53b3af
description: Set up large-scale global and in-day optimization to efficiently optimize your entire Field Service dataset. With dynamic scaling, you don’t need to manually set up optimization groups and define boundaries between areas that need to be optimized together, or split data due to system limits.
products:
  - Field Service
release: "264"
---
# Enable Field Service Dynamic Scaling

Set up large-scale global and in-day optimization to efficiently optimize your entire Field Service dataset. With dynamic scaling, you don’t need to manually set up optimization groups and define boundaries between areas that need to be optimized together, or split data due to system limits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d158595e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158595e74 ">To enable dynamic scaling:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158595e74 ">FSL Admin Permissions custom permission set</td>

          </tr>
        </tbody>
      </table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Dynamic Scaling is available only when you’re using Enhanced Scheduling and Optimization.

1. From the App Launcher, find and open the Field Service Admin app, and then click **Field Service Settings**.
2. Under Optimization, click **Logic**.
3. Select **Enable Dynamic Scaling**.
4. Save your changes.

#### See Also

- [Manage Scheduled Jobs in Field Service](https://help.salesforce.com/s/articleView?id=service.pfs_set_up_jobs_enhanced.htm&type=5&language=en_US)
- [Limits and Limitations for Enhanced Scheduling and Optimization](https://help.salesforce.com/s/articleView?id=service.pfs_enhanced_available_limits.htm&release=264.0.0&type=5 "Learn about the Enhanced Scheduling and Optimization limits and limitations.")
- [Field Service Limits and Limitations](https://help.salesforce.com/s/articleView?id=service.fs_limits.htm&type=5&language=en_US)