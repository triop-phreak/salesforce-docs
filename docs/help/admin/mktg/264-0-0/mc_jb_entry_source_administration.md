---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b8f3bac07d043714f52bc40acfff8ca3b6d58d3f78e8925163c7491d23df001
title: Entry Source Administration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_entry_source_administration.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_entry_source_administration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb04d5faa9507cb5cae5ad3b257fda7eee89b5d8fd419ddb494cf2578c0430fd
description: An entry event is the action that prompts one or more contacts to enter a journey. Entry events are recorded in a data source, which Journey Builder monitors on a schedule you set. Entry events can be journey-specific or reusable.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Entry Source Administration

An entry event is the action that prompts one or more contacts to enter a journey. Entry events are recorded in a data source, which Journey Builder monitors on a schedule you set. Entry events can be journey-specific or reusable.

To find existing reusable events, use the Search field or sort by clicking column headers.

The Reusable Entry Sources page displays this information.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Name and Description</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>The name of the event and a summary of its purpose</p>
            <p style="margin-bottom:0;">Click an event's name to edit. </p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Last Modified timestamp</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">The most recent date and time the event configuration was changed </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Usage</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">The number of journeys that currently use the event</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Availability</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>The status of an event for inclusion in a journey</p>
            <p style="margin-bottom:0;">Administrators can enable or disable event availability or place an event in Test
              Mode.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Event Performance</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">The results of testing the event</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Actions</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Administrator options include copy or delete </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note You can’t delete events that are used by at least one journey.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note Salesforce entry sources, including the Salesforce Data, Campaign, and Experience entry sources, are only editable when no other journey or version uses them. You can't edit the object a Salesforce entry source uses to decide who enters the journey. To choose a different object in a Salesforce entry source, delete and recreate the entry source.

You can configure Journey Builder to begin a journey based on any event configured in Marketing Cloud Engagement.

## Event Availability

The dropdown menu at the top of the page lets you view events according to their availability. To make events on this page unavailable to other marketers in a journey, click the link in the Availability column.

#### See Also

- [Email Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_es_email_studio.htm&language=en_US)
- [Create a Data Extension in Contact Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_create_a_new_data_extension.htm&language=en_US)