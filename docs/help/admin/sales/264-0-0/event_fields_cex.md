---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3a98c7ce1bfe5e256b1e1cde005df09e9d398e8249d2e24de3f2153ca1b219b
title: Event Fields in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/event_fields_cex.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.event_fields_cex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11479d46ad9bc234ccd66795d4e99b6dcf44ac24be2ca4927688be6d05ea2b5d
description: These standard fields for tracking and recording event details are available in Salesforce Classic.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Event Fields in Salesforce Classic

These standard fields for tracking and recording event details are available in Salesforce Classic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic in: <strong>All</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Events with invitees not available in: <strong>Personal</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56504e65">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56504e68">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Activity Currency</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">Indicates the default currency for all currency amount fields in the activity.
            Amounts are displayed in the activity currency. They are also converted to the
            user’s personal currency. Available only in orgs in which multiple currencies
            are used.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">All-Day Event</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">By selecting this checkbox, a user specifies that the event lasts all
            day.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Assigned To</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">
            <p>Indicates the assigned owner of the event. </p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png" alt="Important"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="event_fields_cex__note_y4j_jzn_gcc"><a name="event_fields_cex__note_y4j_jzn_gcc"><!-- --></a><span class="slds-text-title_caps">Important</span> By default, the event is assigned to the user who created it. If
                  the event is created by the Automated Process user, assign the event to a different
                  user. The Automated Process user isn’t a valid value for the Assigned To
                  field.</div>
              </div>
            </div>
            <p>If an event includes invitees, invitees get a copy of the original
              event in which the invitee is the event owner. However, on event detail pages, the
              invitee's copy displays <samp class="parmname">Assigned To</samp> as the person assigned to
              the original event, even though the invitee owns the copy.</p>
            <p style="margin-bottom:0;">This field isn’t
              available in Personal Edition.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Create Recurring Series of Events</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">By selecting this checkbox, a user can set up a series of recurring
            events.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Created By</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">Indicates the user who created the event, including the creation date and time.
            Read only.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Date</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">Indicates the planned date of the event. This field is displayed only if multiday
            events are disabled.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Description</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">Contains a note describing the event. This field holds up to 32 KB of
            data.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Division</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">Indicates the division to which the activity belongs. This value is automatically
            inherited from the related account, lead, case, or custom object, if any. Otherwise,
            the activity belongs to the global division. Available only in orgs in which divisions
            are used to segment data.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Duration</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">Represents the length of an event spanning less than a full day, in hours and
            minutes. This field appears only if multiday events are disabled.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Email</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">Contains the email address of the contact or lead related to the event. This
            field is automatically filled in with the value from the related contact or lead
            record.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">End</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">Indicates the planned end date and time of the event. This field appears only if
            multiday events are enabled.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Event Record Type</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">Contains the name of the field that determines what picklist values are available
            for the record. Available in Professional, Enterprise, Unlimited, Performance, and
            Developer Editions.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Last Modified By</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">Contains the name of the user who last changed the event, including the
            modification date and time. Read only.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Name</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">Contains the name of the contact or lead related to the event. If Shared
            Activities is enabled in your org, a user can relate up to 50 contacts to a
            non-recurring event. This field is visible only to users with the “Read” permission
            for contacts and leads. Relating a contact to an event can affect the account to which
            Salesforce relates the event. See the <samp class="parmname">Related To</samp> field.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Location</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">Indicates the location of the event.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Phone</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">Contains the phone number of the contact or lead related to the event. This field
            is automatically filled in with the value from the related contact or lead
            record.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Private</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">Indicates whether users other than the event owner can see the event details when
            viewing the event owner’s calendar. However, users with the “View All Data” or
            “Modify All Data” permission can see private event details in reports and searches, or
            when viewing other users’ calendars. Exported data files always contain private
            events. Events with invitees and events being added or changed in another
            user’s calendar can’t be marked private. Private events can’t be related to
            other records.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Public</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Before Summer ’13, this field was called <samp class="parmname">Visible in
                    Self-Service</samp>.</div>
              </div>
            </div>
            <p>This checkbox specifies whether a past event is
              visible in the Self-Service portal.</p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Starting with Spring ’12, the
                  Self-Service portal isn’t available for new Salesforce orgs. Existing orgs
                  continue to have access to the Self-Service portal.</div>
              </div>
            </div>
            <p>If digital experiences
              is enabled in your org, the value in this field specifies whether the event is
              visible to external users in Experience Cloud sites. If an external user owns the
              event, that user sees the event in the site regardless of whether the event is
              marked public.</p>
            <p style="margin-bottom:0;">This field is not visible by default. A Salesforce admin can
              expose it.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Related To</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">
            <p>Represents the record that the event is related to, such as an account, an
              opportunity, or a custom object. This field is available only when a user relates the
              event to a contact, not to a lead. The record is visible only to users with the “Read”
              permission for the type of record the event is related to.</p>
            <p>If you relate the event
              to an object other than an account, Salesforce determines the account on the event
              as follows.</p>
            <ul>
              <li>If you relate the event to an opportunity, contract, or custom entity that
                belongs to an account, Salesforce uses that object’s account as the account
                for the event.</li>
              <li>If you relate the event to any other kind of object also relate the event to a
                contact, Salesforce uses the primary contact’s account as the account for
                the event.</li>
              <li>If you leave the <samp class="parmname">Related To</samp> field empty, then Salesforce
                doesn’t relate an account to the event.</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Response</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">Optional field; allows users invited to an event to enter a note when they accept
            or decline the event. This field isn’t available in Personal Edition.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Select Invitees</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">Lets you relate up to 1,000 people (invitees) and resources to the event. When
            you search for people or resources to invite to an event, the Available list displays
            up to 300 results.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Show Time As</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">Picklist. Determines how the event appears when another user views your calendar:
            busy, out of office, or free.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Start</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">Planned start date and time of event. This field appears only if multiday events
            are enabled.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Subject</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">Contains the subject of the event; for example, “Meeting.” A user
            can enter a subject or select from a list of previously defined subjects.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Time</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">Indicates the start time of a planned event. This field appears only if multiday
            events are disabled.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e65 ">
            <samp class="parmname">Type</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56504e68 ">Indicates the event type; for example, email or meeting. Limit for values in the
            picklist is 40 characters.</td>

        </tr>
      </tbody>
    </table>