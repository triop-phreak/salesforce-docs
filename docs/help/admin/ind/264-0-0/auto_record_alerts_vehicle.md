---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a958c817619d931907c30f1706013d064dcc98b5ac6cf3081ebe96b91a12c00
title: Find and Create Alerts on Vehicle Activities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_record_alerts_vehicle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_record_alerts_vehicle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d362941dcf4eda3861e5e6390a23a1d5ec573b646314640c7de8272ecbb37e3b
description: Use record alerts on the Vehicle record page to preempt critical issues and warnings related to a vehicle. Service technicians and sales and service dealers can view alerts related to warranty expiration, scheduled maintenance and repairs, lease extensions, and more. If your company has integrated data from telematics and other connected vehicle systems, you can also surface data related to engine overheating, parts malfunctions, and other details on a Vehicle record.
products:
  - Automotive
release: "264"
---
# Find and Create Alerts on Vehicle Activities

Use record alerts on the Vehicle record page to preempt critical issues and warnings related to a vehicle. Service technicians and sales and service dealers can view alerts related to warranty expiration, scheduled maintenance and repairs, lease extensions, and more. If your company has integrated data from telematics and other connected vehicle systems, you can also surface data related to engine overheating, parts malfunctions, and other details on a Vehicle record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110060e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110060e63 ">To create record alerts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110060e63 ">Automotive Foundation User permission set.</td>

          </tr>
        </tbody>
      </table>

Make sure your admin has added the Flexcard component to the Vehicle page layout to display record alerts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note Create record alerts within Salesforce or via integration with an external system. Record alerts aren’t intended to be created manually in an org.

1. To create a record alert, perform these steps.
    1. From App Launcher, find and select **Record Alerts**.
    2. Click **New**
    3. For What Record, select the record that the record alert pertains to.
        
        For example, select the Vehicle record where you want the alert to appear.
    4. For Parent Record, select the record that sets the context for the alert.
        
        For example, select a Warranty record that needs attention or that expires soon.
    5. Select a record alert category.
    6. To activate the record alert, select **Active**.
    7. Enter a source system ID.
    8. Enter a subject and a detailed description. These values are visible on the record alert component on What Record.
        
        For example, enter the subject as Standard warranty for vehicle expires soon.
    9. For Effective Start Date, select the date from when the alert becomes active.
        
        For example, enter a date that’s 4 months before the warranty expiration date so that the user has adequate time to act on the alert.
    10. For Valid Until Date, select the date when the record alert becomes invalid.
        
        For example, enter a date that’s a week before the warranty expiration date so that the user is prompted to take immediate notice.
    11. For Snooze Until Date, select the date until which the user can snooze the alert.
        
        For example, enter a date that’s 2 months before the warranty expiration date.
    12. Select a Severity, which is populated from the record alert category, if any.
        
        Info, Error, and Warning are the available predefined values, but your admin can add other types.
    13. Save your changes.
2. To view the record alerts on a Vehicle record, perform these steps.
    1. Open a Vehicle record, and select the Alerts component.
    2. To refresh the list of alerts, click ![Refresh](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_refresh.png).
    3. To snooze the alert or dismiss and remove the alert from your view, click ![Quick Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_dropdown.png).
        
        When you snooze a record alert, the Snooze Until Date field is updated for your reference.

![A record alert record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_vehicle_record_alerts.png)