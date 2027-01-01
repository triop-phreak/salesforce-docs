---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a3856c93c400d2e752a52c453115b94adc2380b99c3cf1174be3f7dd40f7c9a
title: Set Up Performance Priming
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_perf_priming_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_perf_priming_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5fa5cd487c48a894ea0913c4b54a941cb1d6a1766216598fb3c8235c2c6135c
description: Turn on Performance Priming so Field Service mobile users get primed offline data. Enable the setting in Field Service Settings, assign the Performance Priming permission, and make sure mobile workers have the Field Service Mobile license.
products:
  - Field Service
release: "264"
---
# Set Up Performance Priming

Turn on Performance Priming so Field Service mobile users get primed offline data. Enable the setting in Field Service Settings, assign the Performance Priming permission, and make sure mobile workers have the Field Service Mobile license.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93365e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93365e77 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93365e77 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93365e77 ">To access Performance Priming</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93365e77 ">Performance Priming for Field Service Mobile</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that each mobile worker has the Field Service Mobile license. For details, see [Give Users Access to the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_perms_standard.htm&release=264.0.0&type=5 "To give your mobile workforce access to the Field Service mobile app, set them up with the right user license and permissions. These steps also apply to Experience Builder site users.").

1. From Setup, in the Quick Find box, enter Field Service Settings, and then select **Field Service Settings**.
2. Under the Lightning SDK for Field Service Mobile section, select **Enable Lightning SDK for Field Service Mobile**.
3. Under the Performance Priming section, select **Enable Performance Priming for offline mobile usage**.
4. Save your changes.
    
    Field Service generates offline briefcases for profiles that have at least one user with the Field Service Mobile license. These read-only briefcases appear in [Briefcase Builder](https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_overview.htm&type=5&language=en_US).
5. From Setup, in the Quick Find box, enter Users, and then select **Permission Sets**.
6. Select the permission set that’s assigned to mobile workers.
7. Click **System Permissions**, and then click **Edit**.
8. Select the **Performance Priming for Field Service Mobile** user permission, and then save the permission set.
9. Assign the permission set to your mobile workers.

Have mobile workers log out of the Field Service mobile app and log in again.

#### See Also

- [Give Users Access to the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_perms_standard.htm&release=264.0.0&type=5 "To give your mobile workforce access to the Field Service mobile app, set them up with the right user license and permissions. These steps also apply to Experience Builder site users.")
- [How Performance Priming Briefcases Work](https://help.salesforce.com/s/articleView?id=service.mfs_perf_priming_briefcases_work.htm&release=264.0.0&type=5 "After you turn on Performance Priming, Field Service creates offline Briefcases for eligible profiles to control which records and metadata sync to mobile clients.")