---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 382f63432057919113a37f67095942ca86c822d998648db441fb0eccb6d4d51a
title: Set Business Hours
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/customize_supporthours.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.customize_supporthours.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcf805b9e530cf8e5508bc48ab5322df050a2b276dde134079bc8d7bcb64fcb4
description: Specify the hours when your support team is available to serve customers. This helps make your department’s processes, such as escalations and milestones, more accurate.
products:
  - Service Cloud
release: "264"
---
# Set Business Hours

Specify the hours when your support team is available to serve customers. This helps make your department’s processes, such as escalations and milestones, more accurate.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d98651e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98651e60 ">To set business hours:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98651e60 ">Manage Business Hours Holidays</td>

          </tr>
        </tbody>
      </table>

Setting business hours lets you apply specific time zones and locations to:

- Milestones in entitlement processes
- Entitlement processes
- Cases
- Case escalation rules

You can also make the Business Hours field available on the Case Layout page so that your service reps can set the times a support team is available to work on the case. By default, business hours are set 24 hours, seven days a week in the default time zone specified in your organization's profile.

Additionally, users with the “Customize Application” permission can add business hours to escalation rules so that when the details of a case match the criteria of an escalation rule, the case is automatically updated and escalated with the times and location on the rule. For example, a case updated with Los Angeles business hours escalates only when a support team in Los Angeles is available.

To set business hours:

1. From Setup, enter Business Hours in the Quick Find box, then select **Business Hours**.
2. Click **New Business Hours**.
3. Type a name for the business hours.
    
    We recommend using a name that will remind users of a location or time zone when they view business hours on a case, entitlement process, or milestone. For example, if your business hours are for a support center in San Francisco, you could use the name San Francisco Business Hours.
4. Click Active to allow users to associate the business hours with cases, escalation rules, milestones, and entitlement processes.
5. Optionally, click Use these business hours as the default to set the business hours as the default business hours on all new cases.
    
    Default business hours on cases can be updated with business hours on escalation rules if the cases match escalation rule criteria and the rule is set to override business hours.
6. Choose a time zone to associate with the business hours in the Time Zone drop-down list.
7. Set your business hours for each day of the week.
    
    - If your support team is available during the entire day every day of the week, select the 24 hours checkbox.
    - Choose the start and end times for the business hours. If the time you want isn’t available, click the field and type it in.
    - Leave the business hours start and end times blank and the 24 hours checkbox deselected to indicate that the support team is not available at all that day.
8. Click **Save**.

After you have set business hours, you can associate them with:

- Escalation rules, so that when the details of a case match the criteria of an escalation rule, the case is updated and escalated with the business hours on the rule.
- Holidays, so that business hours and any escalation rules associated with business hours are suspended during the dates and times specified in holidays.
- Milestones, in entitlement processes so that business hours can change with the severity of a case.
- Entitlement processes, so that you can use the same entitlement process for cases with different business hours.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note All users, even those without the “View Setup and Configuration” user permission, can view business hours via the API.

- **[Guidelines for Setting Business Hours](https://help.salesforce.com/s/articleView?id=service.customize_supporthours_guidelines.htm&release=264.0.0&type=5)**  
    To make your support processes more accurate, define when your support team is available to help customers. There are a few guidelines to keep in mind as you set business hours.

#### See Also

- [Set Up Support Holidays](https://help.salesforce.com/s/articleView?id=service.customizesupport_holidays.htm&release=264.0.0&type=5 "Holidays let you specify the dates and times your customer support team is unavailable. After you create a holiday, you can associate it with business hours to suspend business hours and escalation rules during holiday dates and times.")