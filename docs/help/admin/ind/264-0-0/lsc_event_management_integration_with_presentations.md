---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c27ede460a1d878e92bd00442fc8518e1bc9eef002a689b3952893af526053c9
title: Integration with Presentations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_integration_with_presentations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_integration_with_presentations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3a30f0b0de3b7dec58f06ea1bd888e8da612ff85f3487eb35393cf28ba411bc
description: Let users view recommended, subject-specific presentations, and add the relevant material to present at an event.
products:
  - Life Sciences
release: "264"
---
# Integration with Presentations

Let users view recommended, subject-specific presentations, and add the relevant material to present at an event.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d144231e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144231e68 ">To create a subject material template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d144231e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

## Prerequisites

- Add the Managed Event Presentations Lightning App Builder component onto the Managed Event record page.
- Create dynamic picklist values for Subject Material Template’s Template Type field.
- In the Event Management profile-level Admin Console configurations, in the Presentation Subject Material Template Types field, select the custom value you created in the Subject Material Template’s Template Type field that represents presentations.
- Create presentations to add to your event. See [Create and Manage Presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_create_manage.htm&release=264.0.0&type=5 "Use a centralized content management hub to manage presentations throughout their lifecycle. Create presentations by uploading source files, or assemble new presentations from existing pages in your org. Make sure that field users can access relevant content by linking presentations to specific products and messages and distributing presentations to specific territories. To help ensure compliance and consistency, manage version control and activation schedules.") for more information.
- Create a Managed Event record.
- Create a Subject record. Make sure the usage type is Managed Event.
- Create a Subject Assignment record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Clickstream data is not tracked for event management presentations.

## Create a Subject Material Template for Presentations

Associate a managed event subject with a presentation.

The Subject Material Template object serves as a junction between the Subject and the Presentation objects.

1. From the App Launcher, find and select **Subject Material Templates**.
2. Click **New**.
3. Enter a name for the subject material template.
4. Select the managed event subject you want to associate with a presentation.
5. For Template Type, select the value that represents presentations.
6. For Template Reference, select **Presentation**, and then select a corresponding record.
7. Save your changes.

#### See Also

- [Get Your Org Ready for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_get_org_ready.htm&release=264.0.0&type=5 "Prepare for smooth implementation by completing the prerequisite tasks to set up your org.")
- [Configure Org-Wide Settings for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_org_wide_settings.htm&release=264.0.0&type=5 "Configure the Admin Console settings, such as transaction and logistics rules, that apply universally in your Salesforce org.")
- [Create a Lightning Record Page for Managed Events](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_add_lightning_record_page.htm&release=264.0.0&type=5 "Help users capture event-related information in one place by creating the Managed Event Lightning record page. Add tabs for the various Event Management components, such as expenses, logistics, and presentations.")
- [Create and Manage Presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_create_manage.htm&release=264.0.0&type=5 "Use a centralized content management hub to manage presentations throughout their lifecycle. Create presentations by uploading source files, or assemble new presentations from existing pages in your org. Make sure that field users can access relevant content by linking presentations to specific products and messages and distributing presentations to specific territories. To help ensure compliance and consistency, manage version control and activation schedules.")
- [Event Execution](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_execution.htm&release=264.0.0&type=5 "Launch the electronic sign-in sheet on the day of the event to capture attendee signatures and meal preferences.")