---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c431e301977d3af12ac1beeeff3602a170e21e618465b4973e276ab39c564a1
title: Set Up Automatic Bundling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_set_up_bundling_automatic.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_automatic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a5013031aaa6b7abe262b0e98f69d27873250eb8b2379f620ba3fa7c7907778
description: "Use automatic bundling to create and update bundles instead of managing them manually. Automatic bundling includes two modes: Automated Bundling and Live Bundling. The automatic bundling process looks for service appointments in a particular service territory and then looks at the priority of the bundle policy. After the bundles are created, they appear in the work list with the status None and can be scheduled."
products:
  - Field Service
release: "264"
---
# Set Up Automatic Bundling

Use automatic bundling to create and update bundles instead of managing them manually. Automatic bundling includes two modes: Automated Bundling and Live Bundling. The automatic bundling process looks for service appointments in a particular service territory and then looks at the priority of the bundle policy. After the bundles are created, they appear in the work list with the status None and can be scheduled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120286e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120286e69 ">To set up automatic bundling:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120286e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The automatic bundling process creates bundles:

- If at least two service appointments can be bundled
- Split by service territories that are part of the bundle policy
- Without service appointments that are part of a complex work chain
- For Automated Bundling, if the time between the Earliest Start Permitted and the Due Date of the service appointments overlaps with a 7-day period that starts at the time of the scheduled automatic bundling process. For example, if the Earliest Start Permitted of a service appointment is before the start of the 7-day period and the Due Date is after the end of the 7-day period, it can still be added to the bundle.
    
    For Live Bundling, if the time between the Earliest Start Permitted and the Due Date of the service appointments overlaps with a 2-day period that starts at the time of the scheduled automatic bundling process. For example, if the Earliest Start Permitted of a service appointment is before the start of the 2-day period and the Due Date is after the end of the 2-day period, it can still be added to the bundle.
- In the service appointment details of the created bundle, the Manually Bundled field is deselected. If you manually update the service territory of the bundle or of one of the bundle members after the bundle was automatically created, the Manually Bundled field is selected and the bundle isn’t considered for automatic bundling processes.
- If you use automatic bundling, the bundle is created unscheduled and has your org’s default service appointment status (None by default). All bundle members are unscheduled, and members that were Scheduled get that default status regardless of the status set on **Bundle Member Statuses not to be Propagated**. Your propagation settings apply only when the bundle status changes later after the bundle is created.

It’s recommended to configure restriction policies for the Earliest Start Permitted and Due Date fields. That way, the automatic bundling process doesn’t fail because of service appointments that have an earlier due date than the earliest start permitted.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Automatic bundling requires at least one of each of these policies:

- Restriction policy with Restrict in Automatic Mode selected
- Service territory policy
- Bundle policy with Automatic Bundling selected

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Continuous bundle re-evaluation and recreation is expected behavior by design. While this ensures maximum efficiency, it may generate higher platform event volume in environments with frequent appointment changes.

## Configure the Settings

1. From the App Launcher, find and select **Field Service Settings**.
2. Click **Scheduling**, and then click **Bundling**.
3. Set up Automated Bundling to schedule the bundling process during low-activity times.
    1. Turn on **Automated Bundling**.
    2. Schedule the process.
    3. Click **Apply**. In this example, the automated bundling process is scheduled to run daily at 11 PM.
        
        ![Automated Bundling settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_bundle_automated_bundling.png)
4. Set up Live Bundling to update or create bundles when service appointments are modified or added to your appointment list.
    
    Live bundling adds bundle members only to bundles that were created with automatic bundling. It doesn’t add bundle members to bundles that were created manually. If a bundle member is manually removed from a bundle, live bundling doesn’t add it to the same bundle again.
    
    1. Turn on **Live Bundling**.
    2. Define the frequency of the updates, from 5 to 15 minutes.
    3. Click **Apply**.
        
        ![Live Bundling settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_bundle_live.png)

Service appointments are reconsidered for Live Bundling when you update any of these fields.

- Service Territory
- Due Date
- Early Start
- Status
- Pinned
- Any other field defined in a bundle restriction policy
- Any other field defined in a recordset filter criteria

## Monitor the Automatic Bundling Requests

1. You can receive an email when the automated bundling process fails. To activate the flow that sends the email, take these steps.
    1. From Setup, in the Quick Find box, enter Process Automation, and then select **Flows**.
    2. Open the Send Email for Automated Bundling Failures flow.
    3. To use the flow as is, click **Activate**.
    4. To modify the flow, click **Save As**.
        
        A warning is shown, but if you’ve verified that the Automated Process user has an email address entered in the settings, you can ignore this warning. To check whether it’s entered, from Setup, in the Quick Find box, enter Process Automation, and then select **Process Automation Settings**. Make sure that Automated Process User Email Address is populated.
    5. To check the start time of the flow, edit the Start element and change it as needed. The time is set according to the Automated Process user’s time zone.
    6. The email is sent to the first admin user, according to alphabetical order. To change the recipient of the email, edit the Send Email element, and in the Recipient Address List, enter one or more email addresses.
    7. Activate your version of the flow.
2. Dispatchers can see the status of automatic bundling requests by clicking the light bulb in the Classic Dispatch Console. Automatic bundling requests can also be monitored in the Optimization Requests tab. Automated bundling requests that didn’t manage to run aren’t monitored. If the automatic bundling optimization requests don’t appear, take these steps.
    1. From the object management setting for Optimization Requests, go to Fields & Relationships.
    2. Search for and open the **Type** field.
    3. If you’re using a new Salesforce org, activate the Automated Bundling and Live Bundling picklist values. If you’re using an upgraded Salesforce org, create the Automated Bundling and Live Bundling picklist values.

#### See Also

- [Create an Appointment Bundle Policy](https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_bundle_policy.htm&release=264.0.0&type=5 "Use the default policy, or create multiple policies. You can use the policies for manual bundling, automatic bundling, or both.")
- [Monitor Field Service Schedule Optimization Requests](https://help.salesforce.com/s/articleView?id=service.pfs_monitor_optimization_requests.htm&release=264.0.0&type=5 "Keep an eye on all Field Service schedule optimization requests from the Gantt or the Optimization Requests custom tab.")