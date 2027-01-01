---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a823992337d72069c2e24898c893434be726b8bd424d9cf4682d2f612bb2cd1
title: Get Your Org Ready for Time Off Territory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_time_off_territory_get_your_org_ready.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_time_off_territory_get_your_org_ready.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 487375a7e8d7023f224deee0cb4b22a19afb9d4fb6eabf598a3f4be4c5529362
description: Before using Time Off Territory, configure the necessary validation settings, downtime categories and business hours. These prerequisites ensure time-off entries align with your working hours, prevent scheduling conflicts, and maintain a consistent scheduling experience.
products:
  - Life Sciences
release: "264"
---
# Get Your Org Ready for Time Off Territory

Before using Time Off Territory, configure the necessary validation settings, downtime categories and business hours. These prerequisites ensure time-off entries align with your working hours, prevent scheduling conflicts, and maintain a consistent scheduling experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d65300e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65300e68 ">To manage time off territory settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65300e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

## Enable Required Trigger Handlers

Activate these trigger handlers to enforce Time Off Territory rules, prevent scheduling conflicts, and ensure consistent validation and sharing.

- TUDUpdateHandler
- TUDBHValidationHandler
- TUDVisitValidationHandler
- TUDHolidayValidationHandler
- TUDOverlapHandler
- TUDEventValidationHandler
- TUDSharingHandler
- VisitTimeOffValidationHandler
- MngEventDateTimeValidationHandler

To learn more about these trigger handlers and their trigger conditions, see [Trigger Handlers by Object](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handlers_objects.htm&release=264.0.0&type=5 "Review the names, descriptions, and trigger conditions of the trigger handlers associated with each object."). For instructions on how to activate trigger handlers, see [Manage Trigger Handlers](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_manage.htm&release=264.0.0&type=5 "View all Life Sciences Customer Engagement trigger handlers in one place, and turn them on or off.").

## Configure Downtime Categories for Time Off Territory

Define and set up your own downtime categories so that Time Off Territory events reflect the downtime reasons that matter to your organization, such as company celebration days, training, and regulatory duties.

1. Create custom picklist values for the Downtime Category field on the Territory User Downtime object. For more information, see [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US).
2. Make sure you configure the Field-Level Security settings to give visibility access to your chosen profiles.
3. Add the Downtime Category field to your Territory User Downtime page layout. If you’re moving from standard downtime types to your own downtime categories, remove the Downtime Type field. For more information, see [Customize Page Layouts](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US).

## Configure Business Hours for Time Off Territory

Configure business hours to ensure that Time Off Territory entries are validated against your organization’s working hours.

1. From the App Launcher, find and select **Admin Console**.
2. Select Planner, and then select **Planner Settings**.
3. Select the profile for which you want to apply the Time Slot Interval settings. To apply the settings to all the profiles in the org, select **Default**.
4. For Global Business Hours, search for and select the business hours. If no business hours are available, you must create them first. For instructions, see [Set Business Hours](https://help.salesforce.com/s/articleView?id=service.customize_supporthours.htm&language=en_US).
5. Save your changes.