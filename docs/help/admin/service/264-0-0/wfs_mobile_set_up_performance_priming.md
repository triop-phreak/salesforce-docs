---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25be85a9dd869da7eaa462a69265a5e1f19b82ba3ae83b1aba91f9471a28076b
title: Set Up Performance Priming for Workforce Scheduling in the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_mobile_set_up_performance_priming.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_mobile_set_up_performance_priming.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29e38b726fbe965e2a78a7a8b19e69d6ed7ff71e7f7bff7f95cf634e78897cb4
description: Make visits and associated records available to mobile workers while offline, so technicians can complete and update work at remote sites without a connection.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Set Up Performance Priming for Workforce Scheduling in the Field Service Mobile App

Make visits and associated records available to mobile workers while offline, so technicians can complete and update work at remote sites without a connection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16952e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16952e66 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16952e66 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16952e66 ">To access Performance Priming:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16952e66 ">Performance Priming for Field Service Mobile</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16952e66 ">To set up Workforce Scheduling:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16952e66 ">Workforce Scheduling Manager</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16952e66 ">For mobile workers to use Workforce Scheduling:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16952e66 ">Workforce Scheduling Service Resource</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note Performance Priming is required for offline data in Workforce Scheduling.

Before you begin, make sure each mobile worker has the Field Service Mobile user license. See [Give Users Access to the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_perms_standard.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Mobile Configuration, and then select **Mobile Configuration**.
2. Under the Performance Priming section, slide the toggle to enable Performance Priming.
3. Save your changes.
    
    Field Service generates offline briefcases for profiles that have at least one user with the Field Service Mobile license. These read-only briefcases appear in Briefcase Builder. For Field Service work orders, those profile briefcases control which records sync to the mobile app.
4. From Setup, in the Quick Find box, enter Users, and then select **Permission Sets**.
5. Select the permission set using the Field Service Mobile license.
    1. Click **System Permissions**, and then click **Edit**.
    2. Select the **Performance Priming for Field Service Mobile** user permission, and then save the permission set.
6. Click **System Permissions**, and then click **Manage Assignments**.
7. Click **Edit**, then assign the permission set to your mobile workers.
8. Save your changes.

Have mobile workers log out of the Field Service mobile app and log in again to apply changes.

#### See Also

- [How Performance Priming Briefcases Work](https://help.salesforce.com/s/articleView?id=service.mfs_perf_priming_briefcases_work.htm&type=5&language=en_US)
- [Use Briefcase Builder with Field Service for Offline Work](https://help.salesforce.com/s/articleView?id=service.mfs_offline_briefcase.htm&type=5&language=en_US)
- [Create a High-Volume Briefcase for Field Service](https://help.salesforce.com/s/articleView?id=service.mfs_hvb_create.htm&type=5&language=en_US)