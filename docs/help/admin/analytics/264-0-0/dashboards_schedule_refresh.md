---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 777210222764b11b4f943ee91a0176501ba3e91a510193a2b4e9d89ed7d1bd22
title: Schedule a Dashboard Refresh in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_schedule_refresh.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_schedule_refresh.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d76e5fd038b5d84ef46338b7f16f3a1c50e373f84b9e91527e7f3a03f314370
description: Schedule dashboards to refresh them on a schedule that you set (daily, weekly, or monthly), and receive refreshed dashboards results by email.
products:
  - Cross Cloud
release: "264"
---
# Schedule a Dashboard Refresh in Salesforce Classic

Schedule dashboards to refresh them on a schedule that you set (daily, weekly, or monthly), and receive refreshed dashboards results by email.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68549e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68549e69 ">To schedule and email a dashboard refresh:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68549e69 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Schedule Dashboards</dd>

              </dl>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68549e69 ">To delete the schedule to refresh a dashboard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68549e69 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Modify All Data</dd>

              </dl>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note

- Users with the “View Setup and Configuration” permission can view all the dashboards scheduled to refresh for your organization on the All Scheduled Jobs page. To view the All Scheduled Jobs page, from Setup, enter Scheduled Jobs in the Quick Find box, then select **Scheduled Jobs**. Users with “Modify all Data” permission can click **Del** next to a specific scheduled dashboard refresh to permanently delete all instances of the scheduled refresh.

You can also set up Salesforce to send an email with an HTML version of the dashboard when the refresh completes. For email applications that don't support HTML, the email includes text and a link to the dashboard.

1. On the Dashboards tab, select a dashboard using the View Dashboard field.
2. Click **Refresh** and choose **Schedule Refresh**
    
    Filters aren’t applied when you schedule or email a dashboard.
    
    Each dashboard has a running user, whose security settings determine which data to display in a dashboard.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)
    
    Note If the running user becomes inactive, the dashboard doesn’t run.
3. Select notification settings.
    
    - Click To me to send an email to your user's address.
    - Click To others... to send an email to additional Salesforce users.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)
        
        Note Portal users receive report and dashboard refresh email notifications when the Allow Reports and Dashboards to Be Sent to Portal Users option is enabled.
    
    - Dashboard refresh notifications may not display properly in Outlook 2007.
    - In HTML-formatted dashboard refresh notifications, users can click the name of the dashboard to log in to Salesforce and view the dashboard.
    - To send a dashboard refresh notification to other users, store the dashboard in a public folder with access granted to others. Other users can't access dashboards in your personal folders. To add a dashboard to a public folder, edit the dashboard properties.
    - Users can click components in a dashboard refresh notification to view the source report in Salesforce.
    - Dashboard components that include Visualforce pages and s-controls may not display in dashboard refresh notifications. Users must view them in Salesforce.
    - Dashboard refresh notifications can be viewed offline in email clients.
    - If a dashboard has filters, only the unfiltered version is emailed.
    - By default, Salesforce sends images in dashboard emails as .png (Portable Network Graphic) files, which are not supported in Lotus Notes. When you enable the Use Images Compatible with Lotus Notes in Dashboard Emails > option, Salesforce uses .jpg images, which Lotus Notes supports, when sending dashboard emails. The “Schedule Dashboard” permission is required to view this option.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)
        
        Note Dashboard emails that contain images compatible with Lotus Notes are substantially larger and the image quality can be lower.
4. Schedule the refresh.
    
    1. Set the Frequency field.
        
        Click the Daily, Weekly, or Monthly fields to show more options.
        
        The total number and frequency of your scheduled dashboard refreshes depends on your Salesforce edition. Enterprise, Unlimited, and Performance Editions can have up to 200 scheduled dashboard refreshes. Unlimited and Performance Edition users can schedule up to two dashboard refreshes an hour per day. Enterprise Edition users can schedule up to one dashboard refresh an hour per day. Additional scheduled dashboards may be available for purchase. Contact your Salesforce representative for information.
    2. Specify dates in the Start and End fields.
        
        Dashboards refresh in the time zone of the user who scheduled the refresh. For example, if the Time Zone field on your user record is set to Pacific Standard Time (PST), and you schedule a dashboard to refresh every day at 2:00 PM, then the dashboard will refresh every day between 2:00 PM and 2:29 PM PST.If you view and save a schedule in a time zone different from the one in which it was previously scheduled, the time slot could potentially change.
    3. Under Preferred Start Time, click **Find available options...** to choose a time.
        
        The dashboard refresh runs within 30 minutes of your preferred start time. For example, if you select 2:00 PM, the refresh may happen any time between 2:00 PM and 2:29 PM, depending on availability.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)
        
        Note Your preferred start time may not be available if other users have already selected it.
    
    - If you schedule a dashboard to refresh on a specific day of every month, it only refreshes on months that have that specific day. For example, if you schedule a refresh for the 31st of every month, the dashboard won't refresh on 30-day months. To refresh on the last day of every month, choose “Last” from the On day of every month drop-down list.
    - Dashboards won't refresh as scheduled if the running user doesn't have access to the dashboard folder.
    - If a dashboard has filters, only the unfiltered version is refreshed.
    - You can't schedule refreshes for dynamic dashboards. They must be refreshed manually.
5. Click **Save**.

To delete a scheduled dashboard refresh, click **Refresh** | **Schedule Refresh** | **Unschedule Dashboard**.

The scheduled refresh is permanently deleted, and not sent to the Recycle Bin. Deleting the scheduled refresh does not affect the dashboard itself.

#### See Also

- [Apply a Dashboard Filter](https://help.salesforce.com/s/articleView?id=analytics.dashboard_filters_using.htm&release=264.0.0&type=5 "Filter a dashboard to analyze the information interactively. After you filter a dashboard, the filtered view is preserved so that the next time you see the dashboard, data is filtered in the same view.")
- [Refresh Dashboard Data](https://help.salesforce.com/s/articleView?id=analytics.dashboards_refresh.htm&release=264.0.0&type=5 "To get the most current data, refresh a dashboard at any time. The refresh updates the results for every user who has access to the dashboard. Changing filters on a dashboard also refreshes the dashboard, unless there’s existing cached data. You can view when the dashboard was last refreshed under Last Refreshed.")