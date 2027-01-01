---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7580d9b54276934e0f0ea3cbd23dca9843c9197ca64a9c5210e9e7a4a2e8c2ce
title: How Recurring Events Sync with Salesforce for Outlook (Retiring)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_sync_recurring_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sync_recurring_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b312a9ef6f21c4020ce5c8f5bfb1aad674bc9c0922f0984b3af050492bb7c8f
description: Salesforce for Outlook syncs Salesforce recurring events (repeating events created in Salesforce Classic) with Microsoft Outlook calendars.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# How Recurring Events Sync with Salesforce for Outlook (Retiring)

Salesforce for Outlook syncs Salesforce recurring events (repeating events created in Salesforce Classic) with Microsoft Outlook calendars.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Recurring events are available in Salesforce Classic only.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce for Outlook is available in Salesforce Classic and in Lightning Experience, if <a href="https://help.salesforce.com/articleView?id=000351596&amp;type=1&amp;mode=1&amp;language=en_US" target="_blank">Salesforce Classic is available in your org</a>. Salesforce for Outlook is available with the purchase of Sales Cloud or Government Cloud in: <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d180313e85">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180313e85 ">To sync Salesforce Classic recurring events between Outlook and Salesforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180313e85 ">
            <p>Recurring Events</p>
            <p style="margin-bottom:0;">Read and Edit events</p>
          </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

Salesforce for Outlook syncs recurring events, which are repeating events created in Salesforce Classic). It doesn’t sync event series, which are repeating events created in your Outlook calendar, Lightning Experience, or the Salesforce app). To sync event series between your Outlook calendar and Lightning Experience or the Salesforce app, consider [migrating to Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sfo_move_parent.htm&type=5&language=en_US).

If you’re set up to sync recurring events using Salesforce for Outlook, you can sync recurrences with these patterns. After you sync recurring events to Salesforce, you can relate these events with Salesforce records, including contacts, accounts, and opportunities. Syncing recurring events also helps you maintain an accurate view of your availability when you create events and request meetings from your Salesforce calendar.

- Daily
- Weekly
- Monthly
- Yearly

Recurring events don’t appear on the My Unresolved Items page. Instead, go directly to the recurring events in your calendar and use the side panel to associate the recurring events with Salesforce records.

## Differences Between Outlook and Salesforce Classic Recurring Events

Recurring events work differently in Outlook than they do in Salesforce Classic.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:22.099447513812155%">
          <col style="width:77.90055248618783%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d180313e173">For</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d180313e176">You should know that</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="For" class="slds-cell-wrap" style="vertical-align:top;" headers="d180313e173 ">Ranges of occurrences</td>

            <td data-label="You should know that" class="slds-cell-wrap" style="vertical-align:top;" headers="d180313e176 ">
              <p>If your recurrences include more than 100 occurrences, Salesforce for Outlook creates
                the series with 100 occurrences in Salesforce.</p>
              <p style="margin-bottom:0;">After the dates of occurrences pass,
                Salesforce for Outlook automatically adds another group of occurrences, bringing the total
                future occurrences up to 100 again. The schedule on which Salesforce adds these groups
                depends on the number of occurrences that passed and when you last synced, as well as
                whether you changed any existing occurrences.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="For" class="slds-cell-wrap" style="vertical-align:top;" headers="d180313e173 ">Monthly occurrences</td>

            <td data-label="You should know that" class="slds-cell-wrap" style="vertical-align:top;" headers="d180313e176 ">Salesforce for Outlook doesn’t support the Outlook recurrence pattern option
              <strong class="uicontrol">weekend&nbsp;day</strong>.
            </td>

          </tr>
          <tr class="">
            <td data-label="For" class="slds-cell-wrap" style="vertical-align:top;" headers="d180313e173 ">Yearly occurrences</td>

            <td data-label="You should know that" class="slds-cell-wrap" style="vertical-align:top;" headers="d180313e176 ">
              <p>Salesforce for Outlook only lets you sync yearly events that recur every year. You
                can’t sync events that recur every other year or every three years. If you enter a number
                other than <kbd>1</kbd> for the <strong class="uicontrol">Recur every</strong> option in
                Outlook recurrence patterns, Salesforce for Outlook doesn’t sync the recurring event
                series.</p>
              <p style="margin-bottom:0;">Salesforce for Outlook doesn’t support the Outlook recurrence pattern option
                <strong class="uicontrol">weekend&nbsp;day</strong>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="For" class="slds-cell-wrap" style="vertical-align:top;" headers="d180313e173 ">Events lasting longer than&nbsp;24&nbsp;hours</td>

            <td data-label="You should know that" class="slds-cell-wrap" style="vertical-align:top;" headers="d180313e176 ">Salesforce doesn’t support recurring events lasting longer than 24 hours.</td>

          </tr>
        </tbody>
      </table>

## Modifying Recurring Event Series

You can modify recurring event series, but it's good to know what to avoid, so that you don't lose any details for individual event occurrences that you've modified.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.89054726368159%">
          <col style="width:78.1094527363184%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d180313e259">If you modify</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d180313e262">You should know that</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="If you modify" class="slds-cell-wrap" style="vertical-align:top;" headers="d180313e259 ">Recurring event series in Outlook</td>

            <td data-label="You should know that" class="slds-cell-wrap" style="vertical-align:top;" headers="d180313e262 ">
              <p>Modifications are handled differently depending on which fields you modify. </p>
              <p>Changes
                to some fields are considered to be critical changes. If you make critical changes to your
                recurring event series, the critical changes are given preference to modifications that
                you’ve previously made to individual event occurrences, and the changes you make sync with
                Salesforce. Critical changes to recurring events include modifications to:</p>
              <ul>
                <li>Appointment times (StartDateTime, Duration)</li>
                <li>Recurrence patterns (RecurrenceType, Instance, Interval, DayOfMonth, DayOfWeekMask,
                  MonthOfYear, DayOfWeekIndex)</li>
                <li>Ranges of occurrences (Occurrences, EndDateOnly, EndKind)</li>
              </ul>
              <p>For example, if you modify the appointment time of a series, then later modify the
                appointment time for an individual event, the series appointment time modification
                propagates to the individually modified event, and syncs to Salesforce.</p>
              <p style="margin-bottom:0;">On the other
                hand, non-critical changes (changes to other event fields) that you make to a recurring
                event doesn’t propagate to individually modified events. Likewise, the non-critical changes
                that you make sync to Salesforce for the recurring event, but the individually modified
                events don’t sync.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="If you modify" class="slds-cell-wrap" style="vertical-align:top;" headers="d180313e259 ">Start dates for recurring event series in Outlook</td>

            <td data-label="You should know that" class="slds-cell-wrap" style="vertical-align:top;" headers="d180313e262 ">Salesforce doesn't support modifications to start dates that already occurred.</td>

          </tr>
          <tr class="">
            <td data-label="If you modify" class="slds-cell-wrap" style="vertical-align:top;" headers="d180313e259 ">End dates for recurring event series in&nbsp;Salesforce</td>

            <td data-label="You should know that" class="slds-cell-wrap" style="vertical-align:top;" headers="d180313e262 ">A critical change in Outlook, and clears any modifications you make to individual
              occurrences within the series. Those modifications don't propagate to Outlook. You can,
              however, modify end dates in Outlook, but that type of critical change clears all
              modifications you've made to individual occurrences—in both Outlook and Salesforce.</td>

          </tr>
          <tr class="">
            <td data-label="If you modify" class="slds-cell-wrap" style="vertical-align:top;" headers="d180313e259 ">Individual occurrences</td>

            <td data-label="You should know that" class="slds-cell-wrap" style="vertical-align:top;" headers="d180313e262 ">
              <ul>
                <li>You can lose those changes if you make critical changes to the recurring event
                  series.</li>

                <li>If you delete an individual event from a series, and then move the following occurrence
                  of that event into its place, Salesforce for Outlook doesn't sync that update to
                  Salesforce. Instead, the event that you deleted in Outlook remains in Salesforce along
                  with the event that you moved into its place.<p>For example, you change your recurring
                    event in Outlook. You delete the October 4 occurrence, and move the October 5 occurrence
                    into its place. In Salesforce, you'll see two occurrences on October 4: the one you
                    deleted, and the one you moved into its place. For October 5, you'll have no
                    occurrences.</p>
                </li>

                <li>Outlook modifications propagate to individual events in Salesforce, regardless of
                  whether the ones in Salesforce include critical modifications. Deleted occurrences in
                  Salesforce, however, remain deleted, and aren't replaced with individually modified
                  occurrences from Outlook.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Syncing Between Salesforce for Outlook (Retiring) and Microsoft® Outlook®](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sync.htm&release=264.0.0&type=5 "Stop duplicating your contacts, events, and tasks in Outlook and Salesforce and start syncing between the two systems with Salesforce for Outlook.")
- [Resolve Your Synced Events](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_unresolved_events.htm&release=264.0.0&type=5 "When non-recurring events sync from your email app with Einstein Activity Capture, Lightning Sync, or Salesforce for Outlook, they appear in your Salesforce calendar and on the My Unresolved Items page. Use this page to either assign events to related Salesforce records or confirm that you want to leave them unassigned.")
- [How Events Sync with Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sync_events.htm&release=264.0.0&type=5 "You can keep your Outlook and Salesforce events in sync using Salesforce for Outlook. After an event is in Salesforce, you can assign it to related records, such as contacts, accounts, opportunities, and so on. Syncing events also lets you maintain an accurate view of your availability when you create events and request meetings from your Salesforce calendar.")