---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77756c003aff00dfab0448c7da7f9ef08b775770e4adae86b595be60137ebe05
title: Private Event Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/exchange_sync_admin_sync_private.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_sync_private.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b873a68b73ae8d8f4fe8f568af31432fba98d826414af43548cca6c7505b4bc8
description: When you select the Sync private events setting in your sales reps’ Lightning Sync configurations, events that reps mark as private can sync between Salesforce and your Microsoft or Google calendar. When a private event syncs, it’s marked as private in both calendar applications. However, some situations aren’t supported for private events, such as attendee sync and automatically relating contacts or leads, that.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Private Event Sync

When you select the Sync private events setting in your sales reps’ Lightning Sync configurations, events that reps mark as private can sync between Salesforce and your Microsoft or Google calendar. When a private event syncs, it’s marked as private in both calendar applications. However, some situations aren’t supported for private events, such as attendee sync and automatically relating contacts or leads, that.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud, Service Cloud, and Lightning Platform</td></tr></tbody></table>

## When Do Private Events Sync?

After you turn on the setting, a rep’s private events sync according to the rep’s sync direction.

- If the private event is new, the event syncs after a rep creates the event.
- If a rep created the private event before you turned on the setting, the event syncs after a rep updates the event.

Only an admin can see whether private events are set up to sync for reps or which sync direction is set. It’s important that you explain the sync setup to reps so that they can prepare their calendars accordingly—and keep Great Aunt Alberta’s 95th birthday party out of Salesforce.

If you turn off the Sync private events setting, private events are no longer queued for sync. A version of each private event that was previously synced remains in both Salesforce and reps’ external calendars until reps delete one or both. If reps notice that a few private events sync one last time, those changes were likely queued for sync before you turned off the setting.

## Who Sees Reps’ Private Events When They Sync?

The amount of event information that rep’s colleagues see depends on which application events are viewed from.

- In Salesforce, a private event’s start and end times are visible to colleagues, but event details are hidden. All private event details are visible to Salesforce admins who can view, edit, and report on events. Reps can choose to share more private event details with their colleagues by changing their calendar sharing in their Personal Settings.
- In external calendars, those calendar applications determine how private event details are shared with colleagues and supervisors. Refer to the documentation for your calendar application.

## How Does Lightning Sync Handle Attendees and Related Records on Private Events?

Salesforce doesn’t support adding attendees (Lightning Experience and Salesforce app), invitees (Salesforce Classic), or related records to private events. Therefore, attendees added to private events from Microsoft or Google calendars don’t sync to Salesforce. Likewise, Salesforce users who are invited to private events from Microsoft or Google calendars can’t see the event on their Salesforce calendars. And records can’t be automatically related to events marked as private, even if the Automatically relate events to Salesforce records setting is selected in a rep’s sync configuration.

Here’s how private events sync is managed when reps set or change the private setting on events.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55181e136">Rep’s action</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55181e139">From this application</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55181e142">Sync outcome</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55181e145">Sync back outcome (occurs for reps set to sync both ways)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Rep’s action" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d55181e136 ">Rep creates a private event.</td>

            <td data-label="From this application" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e139 ">Exchange or Google Calendar</td>

            <td data-label="Sync outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e142 ">
              <p>The event syncs to Salesforce as private. </p>
              <p style="margin-bottom:0;">If the event includes attendees,
                the attendee field doesn’t sync to Salesforce. The event doesn’t sync to
                Salesforce for any of the meeting attendees who are Salesforce users.</p>
            </td>

            <td data-label="Sync back outcome (occurs for reps set to sync both ways)" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e145 ">If the event is updated in Salesforce, when it syncs back to Exchange or
              Google, attendees remain on the Exchange or Google version of the event.</td>

          </tr>
          <tr class="">
            <td data-label="From this application" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e139 ">Salesforce</td>

            <td data-label="Sync outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e142 ">The event syncs to Exchange or Google as private.</td>

            <td data-label="Sync back outcome (occurs for reps set to sync both ways)" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e145 ">No unexpected outcome.</td>

          </tr>
          <tr class="">
            <td data-label="Rep’s action" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d55181e136 ">Rep converts a syncing, private event to public.</td>

            <td data-label="From this application" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e139 ">Exchange or Google Calendar</td>

            <td data-label="Sync outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e142 ">
              <p>When the event syncs to Salesforce, the event is marked as public.</p>
              <p style="margin-bottom:0;">If the
                event includes attendees, the attendee field syncs to Salesforce. The event syncs
                to Salesforce for any of the meeting attendees who are Salesforce
                users.</p>
            </td>

            <td data-label="Sync back outcome (occurs for reps set to sync both ways)" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e145 ">No unexpected outcome.</td>

          </tr>
          <tr class="">
            <td data-label="From this application" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e139 ">Salesforce</td>

            <td data-label="Sync outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e142 ">
              <p>When the event syncs to Exchange, Einstein Activity Capture doesn’t convert the
                event to public. The event is updated in Salesforce and remains private in
                Exchange.</p>
              <p style="margin-bottom:0;">When the event syncs to Google, the event is marked as public. If the
                rep adds attendees after converting the event to public, the attendees field syncs
                to Google.</p>
            </td>

            <td data-label="Sync back outcome (occurs for reps set to sync both ways)" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e145 ">No unexpected outcome.</td>

          </tr>
          <tr class="">
            <td data-label="Rep’s action" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d55181e136 ">Rep converts a syncing, public event to private.</td>

            <td data-label="From this application" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e139 ">Exchange or Google Calendar</td>

            <td data-label="Sync outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e142 ">
              <ul>
                <li>If the Exchange or Google version of the event includes no attendees or
                  related records, the event syncs to Salesforce as private.</li>

                <li>If the Exchange or Google version of the event includes attendees or related
                  records, Einstein Activity Capture doesn’t convert the event to private in
                  Salesforce. The event remains as public, and attendees and related records are
                  retained.</li>

              </ul>
            </td>

            <td data-label="Sync back outcome (occurs for reps set to sync both ways)" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e145 ">If the event remains public in Salesforce and the Exchange or Google version of
              the event is private, Einstein Activity Capture immediately syncs the event back as
              private.</td>

          </tr>
          <tr class="">
            <td data-label="From this application" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e139 ">Salesforce</td>

            <td data-label="Sync outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e142 ">
              <p>When the event syncs to Exchange, Einstein Activity Capture doesn’t convert the
                event to private. The event is updated in Salesforce and remains public in
                Exchange.</p>
              <p>When the event syncs to Google:</p>
              <ul>
                <li>If the Salesforce version of the event includes no attendees or related
                  records, the event syncs to Google as private.</li>
                <li>If the Salesforce version of the event includes attendees or related records,
                  the rep is required to remove both before the event can be converted to private.
                  Then the event can be saved and syncs to Google as private. <p>Any previously
                    syncing attendees remain on the Google version of the event.</p>
                </li>
              </ul>
            </td>

            <td data-label="Sync back outcome (occurs for reps set to sync both ways)" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e145 ">If any future updates are made to the attendees field from Google, the changes
              don’t sync to Salesforce as long as the event remains private.</td>

          </tr>
          <tr class="">
            <td data-label="Rep’s action" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e136 ">Rep converts one occurrence of a syncing, public event series to
              private.</td>

            <td data-label="From this application" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e139 ">Salesforce</td>

            <td data-label="Sync outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e142 ">
              <p>Microsoft doesn’t allow one occurrence of a series to have a different privacy
                setting than the rest of the series. When Einstein Activity Capture queues the event
                for sync, it reverts the occurrence back to public in Salesforce because the change
                can’t sync to the Microsoft calendar. </p>
              <p style="margin-bottom:0;">If reps removed any attendees or related
                records before saving the record in Salesforce, those items are
                restored.</p>
            </td>

            <td data-label="Sync back outcome (occurs for reps set to sync both ways)" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e145 ">No unexpected outcome.</td>

          </tr>
          <tr class="">
            <td data-label="Rep’s action" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e136 ">Rep converts one occurrence of a syncing, private event series to
              public.</td>

            <td data-label="From this application" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e139 ">Salesforce</td>

            <td data-label="Sync outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e142 ">Microsoft doesn’t allow one occurrence of a series to have a different privacy
              setting than the rest of the series. When Einstein Activity Capture queues the event
              for sync, it reverts the occurrence back to private in Salesforce because the change
              can’t sync to the Microsoft calendar.</td>

            <td data-label="Sync back outcome (occurs for reps set to sync both ways)" class="slds-cell-wrap" style="vertical-align:top;" headers="d55181e145 ">No unexpected outcome.</td>

          </tr>
        </tbody>
      </table>

Reps can convert one occurrence of a syncing event series if the event series was created in an Exchange Calendar, Lightning Experience, or the Salesforce app. Event series sync isn’t supported for Google Calendar or Salesforce Classic.

#### See Also

- [Define Lightning Sync for Microsoft® Exchange Settings for Reps](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_configurations.htm&release=264.0.0&type=5 "After reps prepare their Exchange events to sync with Salesforce, admins can define sync settings for groups of reps in Lightning Sync configurations. This step kicks off the sync process, and determines how reps contacts and events sync between applications.")
- [What's the difference between private items in both Salesforce for Outlook (Retiring) and Microsoft® Outlook®?](https://help.salesforce.com/s/articleView?id=sales.faq_sfo_private_items.htm&release=264.0.0&type=5 "Private items in Microsoft Outlook and Salesforce differ in unexpected ways. Before choosing to sync private events, consider how they’re displayed to colleagues in each system.")
- [Calendar Sharing](https://help.salesforce.com/s/articleView?id=sales.calendar_sharing_parent.htm&release=264.0.0&type=5 "Give coworkers access to view or edit your calendar in Salesforce Classic and Lightning Experience.")