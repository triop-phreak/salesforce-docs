---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4691b0fc5008bffc8cda244eddbeaadf9bb5cd58b10ea9d9a507eec8bc09bda9
title: Enable Multiday Field Service Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_multiday.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_multiday.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f738fbcfc3c3c443e2efe92faadb2ac781cbc0c629c1257fd7c4b8ead147d399
description: Some Field Service industries have service appointments that span multiple days, for example, utility infrastructure repairs and installations. With multiday service appointments you can schedule service appointments that span resources' nonavailability without rule violations.
products:
  - Field Service
release: "264"
---
# Enable Multiday Field Service Appointments

Some Field Service industries have service appointments that span multiple days, for example, utility infrastructure repairs and installations. With multiday service appointments you can schedule service appointments that span resources' nonavailability without rule violations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85741e76">User
                Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85741e76 ">To customize the Field Service managed package:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85741e76 ">Customize Application</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85741e76 ">To use the Long-Term Gantt view:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85741e76 ">Longterm View custom permission</td>

            </tr>
          </tbody>
        </table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

1. From the App Launcher, find and open the **Field Service Admin** app, and then click the **Field Service Settings** tab.
2. Click **Scheduling** | **General Logic**.
3. In the Multi-day service appointment field field, select **Is MultiDay**.
4. In Setup, add the Is MultiDay field to your service appointment page layout and save your changes.
5. From Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets** under Users.
6. Click **Field Service Dispatcher Permissions**.
7. In the Apps section, click **Custom Permissions**.
8. Click **Edit**.
9. Add the Longterm View custom permission to the Field Service Dispatcher permission set. This permission lets dispatchers select the Long-Term view in the Gantt, which displays up to 6 months at a time. The Long-Term view displays up to 1000 service appointments. The Long-Term view comes with filtering options, including the option to show only multiday appointments. Customize your Long-Term view settings from the Gantt filter’s Hours tab.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note The Long-Term view replaces the Multiday view, which displays 5 weeks at a time but doesn’t include filtering options.
10. Click **Save**.
11. To indicate that a service appointment must span multiple days, select **Is Multiday** on the appointment.
    
    The length of the multiday appointment is based on its duration and the assigned resource’s availability.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_example.png)

Example Let’s say you want to find the best resource to complete a multiday service appointment in San Francisco. Your service resources in San Francisco have operating hours from 9:00 AM to 6:00 PM, and their Resource Availability Work Rule gives them 30 minutes of travel time to and from appointments.

You need to schedule a multiday service appointment that lasts 10 hours. Given your service resources’ travel and time constraints, the Classic Dispatch Console finds the best service resource for the job. In this example, Alan Reed is the service resource who’s most available for this service appointment.

![A screenshot of the Classic Dispatch Console that shows the best resource for this multiday service appointment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_dispatcher_console_best_match.png)

The Classic Dispatch Console automatically takes your service resources’ travel and break times into account to optimize your multiday appointments.

## Considerations for Multiday Scheduling

Keep these considerations in mind when you implement multiday scheduling in your org.

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

- Lunch breaks are shown on the Gantt as an overlap with the multiday service appointment when using Enhanced Scheduling and Optimization.
    
    ![Lunch break shown as an overlap with multiday with enhanced optimization](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_lunch_day_multiday_gantt_overlap.png)
- On multiday service appointments, the Scheduled Start and Scheduled End times must fall within the assigned resource’s time slots in their operating hours.
- Multiday scheduling doesn’t consider customer availability (visiting hours) listed on the work order.
- Multiday work calculations are run when the assigned resource changes or the service appointment Duration, Scheduled Start, or geolocation changes. This behavior isn't supported when using Enhanced Scheduling and Optimization.
- Manually adjusting the Scheduled Start time or Scheduled End time of a multiday service appointment isn't supported if you're using Enhanced Scheduling and Optimization. If a dispatcher changes a multiday service appointment's duration on the Gantt to the next day, the appointment's Scheduled Start and Scheduled End times remain unchanged.
- If you drag and drop a multiday service appointment, or manually change its Scheduled Start (when you're not using Enhanced Scheduling and Optimization), the appointment’s Scheduled End isn’t automatically extended beyond the due date. The appointment can be manually moved beyond the Due Date, but its Duration remains unchanged.
- To prevent the scheduling optimizer from proposing time slots that don't fully respect resources' availability, configure a TimeSlot Designated Work work rule.
- When scheduling multiday service appointments, the time between the Scheduled Start and Scheduled End includes the duration of the job as well as travel time from and to the assigned resource's home base for each day of the appointment. The duration of any Break type Resource Absence records is also included if the Service Resource Availability work rule is set to create breaks for the service resource.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note To change the travel time logic, update the Travel From Home and Travel To Home fields on the Service Resource Availability work rule. These fields let you allocate a number of minutes at the day’s start and end for the resource’s travel at their own expense. If they’re left blank, the schedule automatically includes calculated travel time. For example, enter 60 in each field if resources must be present at the site at the start of the day. This way, the schedule doesn’t include travel time for resources whose home base is less than an hour from the site.
- When you're using Enhanced Scheduling and Optimization, and the Sliding and Reshuffling option is enabled:
    - When you try to schedule a multiday service appointment, other service appointments can only slide to earlier or later in the day. They can’t be reshuffled or dropped.
    - When you try to schedule a high-priority service appointment, multiday service appointments can’t be reshuffled or dropped, even if they have a lower priority.
- Enhanced Scheduling and Optimization doesn't properly handle multiday work that starts or ends during nonworking hours at a time when travel at the resource's expense is allowed. Such cases can result in incorrect overlapping violations and inaccurate travel times.
- A service resource can’t be assigned to any other appointment during a multiday service appointment.
- When you’re not using Enhanced Scheduling and Optimization, multiday service appointments that overlap with other appointments don’t trigger the Fix Overlaps action.
- Multiday service appointments can’t be assigned to capacity-based service resources.
- Multiday service appointments can’t span more than eight weeks (calendar days). For automated scheduling, for example Appointment Booking, Schedule, and optimization, a maximum of 30 days is supported based on a 30 day search horizon. Appointments must fit completely within the 30-day window.
- The combination of multiday scheduling and complex work isn’t supported. If a multiday service appointment has a [scheduling dependency](https://help.salesforce.com/articleView?id=pfs_complex_work.htm&type=5&language=en_US), its Scheduled End date isn't calculated when the appointment is scheduled. We recommend that you don’t create dependencies between multiday appointments.
- When you’re not using Enhanced Scheduling and Optimization, you can only schedule one multiday service appointment at a time.
- When you’re not using Enhanced Scheduling and Optimization, the resource utilization calculation for multiday service appointments factors in the duration of the appointment that’s scheduled for each day. When you’re using Enhanced Scheduling and Optimization, the calculation ignores multiday service appointments altogether.

#### See Also

- [Complex Work in Field Service](https://help.salesforce.com/s/articleView?id=service.pfs_complex_work.htm&release=264.0.0&type=5 "To stay on top of complex projects and multistage work, create scheduling dependencies between related service appointments. Scheduling dependencies help you account for situations when technicians need to perform related service appointments in a certain order. For example, ensure that a particular appointment can’t start until a related appointment is complete or that two appointments must start at the same time.")
- [Field Service Limits and Limitations](https://help.salesforce.com/s/articleView?id=service.fs_limits.htm&release=264.0.0&type=5 "Learn about the limits and limitations of Field Service and Operations.")