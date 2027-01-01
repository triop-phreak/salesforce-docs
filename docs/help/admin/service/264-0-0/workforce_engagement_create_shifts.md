---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae19abc5994082e8ddc499ef8bd28fd7e55d59d12b9ee3bdfd9fe01bd7ba8c7b
title: Create Shifts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_create_shifts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_shifts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d62a88941666c67770bfcedd6b3ca4d7d51cecf16adbf6f152464692de782184
description: Create shifts for particular dates and times when you need coverage and then assign those shifts to support reps.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create Shifts

Create shifts for particular dates and times when you need coverage and then assign those shifts to support reps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce user interfaces, editions, and add-ons that support Workforce Management and Quality Management">View supported editions</a>.</td></tr></tbody></table>

**User Permissions Needed**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To create a shift or apply a template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Shift Scheduling Planner</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Workforce Engagement Planner</p>
            </td>

          </tr>
        </tbody>
      </table>

You can create shifts manually, using shift templates, or using shift templates and shift patterns. When you create shifts with shift templates, you can create many shifts at once. If you want to create a repeating pattern of shifts, create shift patterns to use with your shift templates.

After you create active shift templates and shift patterns, in the shift manager, click **New from Pattern** to quickly create multiple shifts for the upcoming weeks. If you specify a service resource who isn't available in the pattern, the shift is still created and assigned. For example, if a support rep has a scheduled Resource Absence, the shift is still created and assigned to that resource.

Here's how to create a shift manually.

1. Open **Shifts** in the App Launcher.
2. Select a list view from the dropdown menu.
    
    Because the All Shifts list view can contain many shifts, we recommend that you create a custom list view. For example, create a list view that filters shifts by service territory or other criteria.
3. Change to the schedule view.
4. Hover over the calendar in the column for the date you want this shift to occur on, and click **\+ New Shift**.
5. Select a start and end time for the shift. A second set of times shows the shift's start and end in the service territory's time zone.
6. Select a shift status. You can specify custom shift status values, or use these defaults.
    - Tentative—The shift is tentatively defined. It can be assigned to a service resource or unassigned.
    - Published—The shift is assigned to a service resource and published. In Workforce Management, the support rep can view it in Home. In Shift Scheduling, the support rep can see the shift schedule with the user permission View Shift Scheduling Results.
    - Confirmed—The shift assignment is confirmed.
7. Optionally, fill in the rest of the fields.
    1. Add the service territory and job profile.
        
        The service territory indicates where the work takes place. The job profile describes the expertise needed for the work.
    2. Select a service resource. When the scheduling tools consider a shift that's already assigned, they look for the best match. They can keep or override your service resource selection.
8. Click **Save**. Or to create another shift, click **Save and New**.
9. View your new shifts in your custom list view or the schedule view.

- **Create Shift Templates**
    
    Create shifts more quickly with templates. Insert a template of pre-populated fields instead of manually completing fields in the shift creation pane.
- **Create Shifts in Bulk from a Capacity Plan**
    
    In Workforce Management, you can add shifts that your short-term capacity plan predicts as necessary. You can schedule shifts quickly and accurately when you create them directly from your plan. No more cloning shifts one-by-one and tracking how many you still need.
- **Non-Standard Shifts**
    
    Non-standard shifts are shifts not sought by contact center reps for various reasons, such as inconvenient hours or increased workload. Identifying and marking shifts as non-standard helps the planner assign shifts in a more equitable and balanced way, which can reduce support rep dissatisfaction and attrition.

- **[Create Shift Templates](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_shift_templates.htm&release=264.0.0&type=5)**  
    Create shifts more quickly with templates. Insert a template of pre-populated fields instead of manually completing fields in the shift creation pane.
- **[Create Shifts from a Capacity Plan](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_shifts_bulk.htm&release=264.0.0&type=5)**  
    Use a capacity plan to create the shifts your contact center needs to meet its staffing requirements. The capacity plan defines the coverage you need. When you create shifts from a capacity plan, the process accounts for existing shifts and uses your shift templates to create only the additional shifts needed.
- **[Non-Standard Shifts](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_nonstandard_shifts.htm&release=264.0.0&type=5)**  
    Non-standard shifts are shifts not sought by contact center reps for various reasons, such as inconvenient hours or increased workload. Identifying and marking shifts as non-standard helps the planner assign shifts in a more equitable and balanced way, which can reduce support rep dissatisfaction and attrition.