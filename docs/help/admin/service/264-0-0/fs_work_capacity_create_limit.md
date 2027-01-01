---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc0f08dcac7f3da1c13eea63aa615c5375884f40df2d43627a02183d9a54f374
title: Create a Work Capacity Limit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_work_capacity_create_limit.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_work_capacity_create_limit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d793a876fdd7c1fd0577f3efc9f449c5c8b1f6af24a65db40df6484a1eae405e
description: Work capacity limits let you control the amount of work scheduled for service resources according to specific values of a service appointment’s attribute (workstream). Work capacity limits are defined per service territory, for a certain time resolution, and over a given open or closed-end date range. Define the work capacity limit for the whole service territory or restrict it to a specific value of a service appointment’s attribute (workstream). Define the limit threshold as the maximum number of hours or what percentage of the available work capacity you can schedule for a service territory or the specific workstream. After you create a work capacity limit, you can edit its description, limitation value, start and end dates, and days of the week. You can edit WCLs only if they're inactive. You can also edit the limit for a specific date by editing the work capacity usage object. Editing the daily limit doesn’t change the limit value in the work capacity limit object.
products:
  - Field Service
release: "264"
---
# Create a Work Capacity Limit

Work capacity limits let you control the amount of work scheduled for service resources according to specific values of a service appointment’s attribute (workstream). Work capacity limits are defined per service territory, for a certain time resolution, and over a given open or closed-end date range. Define the work capacity limit for the whole service territory or restrict it to a specific value of a service appointment’s attribute (workstream). Define the limit threshold as the maximum number of hours or what percentage of the available work capacity you can schedule for a service territory or the specific workstream. After you create a work capacity limit, you can edit its description, limitation value, start and end dates, and days of the week. You can edit WCLs only if they're inactive. You can also edit the limit for a specific date by editing the work capacity usage object. Editing the daily limit doesn’t change the limit value in the work capacity limit object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72917e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72917e69 ">To create, edit, or delete a Work Capacity Limit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72917e69 ">Create, Update, or Delete on the Work Capacity Limits object</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Work Capacity Limits**.
2. From the Work Capacity Limit list view, click **New**. The Limit Number is added automatically.
    
    ![In the new work capacity limit form enter the limit information](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/wc_new_work_capacity_limit.png)
3. Select the service territory.
4. To limit the work at the service territory level select **Service Territory Limit**.
5. To apply to a specific workstream in the service territory:
    1. Select the field that represents the attribute to use for limiting capacity from the Service Appointment Field.
        
        The service appointment field is set the first time a work capacity limit is created for your Salesforce org. If you select another service appointment field, you get an error.
        
        The data types supported for service appointment fields are Number (int, double), Text (string), Checkbox, Picklist, and Lookup.
    2. In Field Value, enter the value of the service appointment field.
        
        For example, for the Work Type attribute, enter Maintenance.
6. Enter the scheduling information:
    
    - Time period
    - Limitation units: Hours or Percentage
    - Limitation value in whole numbers greater or equal to zero
    - Start date
    - (Optional) End date
    
    Close-ended time ranges take precedence over overlapping open-ended time ranges when you’re limiting work.
7. Select the days of the week to which the limitation applies. Select at least one day.
8. If the limit override policy is set per limit in Field Service Settings define the override policy for this limit..
    
    - Leave empty for no limit override.
    - Enter 0 for the relaxation to start at midnight on the day of service.
    - Enter a positive integer to set the limit override to start this number of hours after midnight on the day of service (maximum 23 hours).
    - Enter a negative integer to set the limit override to start this number of hours before midnight on the day of service (maximum 336 hours, 14 days).
    
    If the limit override policy isn’t set per limit in Field Service Settings, this value is ignored.
9. Save the new work capacity limit.
10. (Optional) To activate the work capacity limit, on the Work Capacity Limit list view, click **Edit**, and select **Active**.
    
    You can also activate it directly from the Work Capacity Limit list view.