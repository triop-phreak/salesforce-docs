---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85c8af1bfff0ef17bbb3b03e901d40a2569b5dd0063eca387918bd221581a976
title: Entry Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_entry_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_entry_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85830fb4cd6b6149b2d03917becea88302f7acf0d4d1e03cb0d63d908439c180
description: Use this page to understand and gauge the flow of contacts into a journey in Journey Builder. This page also shows the journeys that use this entry source under Journey Usage. View a list of contacts that weren’t accepted and an explanation by clicking View Rejected Contacts.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Entry Results

Use this page to understand and gauge the flow of contacts into a journey in Journey Builder. This page also shows the journeys that use this entry source under Journey Usage. View a list of contacts that weren’t accepted and an explanation by clicking View Rejected Contacts.

After a journey is activated, click **View Event Results** to access the journey's entry results over the previous 30 days. You can view these results on the page:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Subheading</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Description</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Entry Source Evaluation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Pending Evaluation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>These contact records are waiting to enter the queue for evaluation against the
                entry source filter (if the entry source includes a filter). </p>
              <p style="margin-bottom:0;">This section is only
                visible when contacts are pending.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Entry Results for the last 30 days</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Contacts Evaluated</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Total number of contacts evaluated for journey entry. </p>
              <ul>
                <li>A data extension entry event with a filter logs only contacts that meet the
                  entry criteria, so a low or zero count means that the contacts didn't meet the
                  criteria.</li>

                <li>An API or legacy contact event logs all contacts, including those that don't
                  meet the entry criteria.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Contacts Accepted </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">The number of contacts that met entry criteria and were admitted to the
              journey.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Rejected Contacts </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>The number of contacts that weren’t accepted into a journey. This section also
                includes failed event statuses, such as contacts failing on an Email activity,
                failing on an Update Contact activity, or meeting the goal or exit criteria. </p>
              <ul>
                <li>A data extension entry event doesn't log the contacts that don't meet the
                  criteria.</li>

                <li>An API or legacy contact event logs contacts that don't meet the entry
                  criteria with the status <code>DidNotMeetEntryCriteria</code>.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [View Journey Health Data](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_view_journey_health_data.htm&release=264.0.0&type=5 "Use the Journey Health panel in Journey Builder to view goal and journey population data for a running or stopped journey.")
- [Confirm Journey Entry](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_confirm_journey_entry.htm&release=264.0.0&type=5 "Check Journey Builder Analytics.")