---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f5a82159c7d11519c81a83ea4e5e7fa83795e0a2d4c0d94a4af783608fc4a43
title: Configure Enhanced Optimization per Territory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_enhanced_optimization_per_territory_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_enhanced_optimization_per_territory_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e2ba9f213711848cc2466a4fa8d17c4e341e744729c7d6e333e605b97c11894
description: Configure your Enhanced Optimization per Territory settings and assign user permissions.
products:
  - Field Service
release: "264"
---
# Configure Enhanced Optimization per Territory

Configure your Enhanced Optimization per Territory settings and assign user permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in Lightning Experience and Salesforce Classic in these editions where Field Service is enabled: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39358e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39358e63 ">To enable Enhanced Optimization Per Territory:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39358e63 ">Customize Application </td>

          </tr>
        </tbody>
      </table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**. Next, click **Service Territory**, and then scroll to the Page Layouts section.
2. Click **Page Layouts**, and then click **SFS Service Territory Layout**.
3. Click **Edit**.
4. Drag the **Use enhanced scheduling and optimization** field to the page layout, and then save your changes.
5. From the App Launcher, find and open the **Field Service Admin** app, and then click the **Service Territories** tab.
6. Click the service territory name for which you want to enable enhanced optimization.
7. Select **Use enhanced scheduling and optimization**.
8. When you’re using the Enhanced Scheduling and Optimization engine, the way a schedule is built can differ from how a schedule is built when you aren’t using this engine. To avoid misalignments in the schedule due to scheduling with different engines, pin the service appointments scheduled for the next day, and then unschedule all appointments from the following day onwards so that the Gantt is empty.
9. Run optimization using the enhanced optimization engine, or reschedule all service appointments.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note We recommend unscheduling and rescheduling the service appointments during off-hours to avoid the possibility of double-booking.

#### See Also

- [Limits and Limitations for Enhanced Scheduling and Optimization](https://help.salesforce.com/s/articleView?id=service.pfs_enhanced_available_limits.htm&release=264.0.0&type=5 "Learn about the Enhanced Scheduling and Optimization limits and limitations.")
- [Limitations for Enhanced Optimization per Territory](https://help.salesforce.com/s/articleView?id=service.pfs_enhanced_optimization_per_territory_limitations.htm&release=264.0.0&type=5 "All Limits and Limitations for Enhanced Scheduling and Optimization apply to Enhanced Optimization per Territory.")
- [Set Up and Run Enhanced Optimization Jobs](https://help.salesforce.com/s/articleView?id=service.pfs_set_up_jobs_enhanced.htm&release=264.0.0&type=5 "Optimize your team’s Field Service schedule for one or more service territories across a specified range of days. You can configure the optimization to run automatically, for example, every night or several times a day, or run it as needed.")
- [Transition to Enhanced Scheduling and Optimization](https://help.salesforce.com/s/articleView?id=service.pfs_enhanced_transition.htm&release=264.0.0&type=5 "Salesforce orgs created in Summer ’23 and later have Enhanced Scheduling and Optimization enabled by default for all service territories. If you're not using Enhanced Scheduling and Optimization, you can enable the enhanced engine for all or selected service territories. You can easily upgrade all service territories with guided steps comprising a readiness check and links to Salesforce Help. This transparency helps you adopt Enhanced Scheduling and Optimization and benefit from innovative features, more efficient services, and improved scalability, performance, and schedule quality.")