---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5c49a8a6db16f86b8109f4dfd4ef7879509ee97ab627b27385e256f11549fe4
title: Event Fields in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/event_fields_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.event_fields_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4751a04b561b321fcaa9636324edc863c2eaa9b2b0e154418f4e04e739c9059
description: These standard fields for tracking and recording event details are available in Lightning Experience.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Event Fields in Lightning Experience

These standard fields for tracking and recording event details are available in Lightning Experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>All</strong> Editions except <strong>Personal</strong> and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70955e62">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70955e65">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">Activity Currency</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">Indicates the default currency for all currency amount fields in the activity.
            Amounts are displayed in the activity currency. They’re also converted to the user’s
            personal currency. Available only in orgs in which multiple currencies are
            used.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">All-Day Event</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">By selecting this checkbox, a user specifies that the event lasts all day. When selected (<code>true</code>), the Start and End fields are shown as dates. When not selected (<code>false</code>), the Start and End fields are shown as dates and times. When users without access to this field create records, this field is set to false.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">Assigned To</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">
            <p>Indicates the assigned owner of the event. </p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png" alt="Important"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="event_fields_lex__note_y4j_jzn_gcc"><a name="event_fields_lex__note_y4j_jzn_gcc"><!-- --></a><span class="slds-text-title_caps">Important</span> By default, the event is assigned to the user who created it. If
                  the event is created by the Automated Process user, assign the event to a different
                  user. The Automated Process user isn’t a valid value for the Assigned To
                  field.</div>
              </div>
            </div>
            <p>If an event includes invitees, invitees get a copy of the original
              event in which the invitee is the event owner.</p>
            <p style="margin-bottom:0;">This field isn’t available in
              Personal Edition.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">Attendees</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">Lets you relate people and resources to an event. In Lightning Experience and the
            Salesforce mobile app, the people you invite to your events are called attendees. In
            Salesforce Classic, they’re called invitees. In Lightning Experience and the
            Salesforce mobile app, users get the Attendees field when admins add it to Event page
            layouts or quick actions layouts. </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">autoRelateEventAttendees</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">
            <p>When users add attendees to events, events are automatically related to up to 50
              contacts or one lead. An attendee is matched by their email address to a contact or
              lead. </p>
            <p>Admins control this field on the Activity Settings page.</p>
            <p style="margin-bottom:0;">Available in
              API version 42.0 and later.</p>
          </td>

        </tr>

        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">Created By</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">Indicates the user who created the event, including the creation date and time.
            Read only.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">Date</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">Indicates the planned date of the event. This field is displayed only if multiday
            events are disabled.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">Description</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">Description of the event. The limit is 32 KB of data.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">Division</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">Indicates the division to which the activity belongs. This value is inherited
            from the related account, lead, case, or custom object, if any. Otherwise, the
            activity belongs to the global division. Available only in orgs in which divisions are
            used to segment data.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">Duration</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">Represents the length of an event spanning less than a full day, in hours and
            minutes. This field appears only if multiday events are disabled.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">Email</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">Contains the email address of the contact or lead related to the event. This
            field is filled in with the value from the related contact or lead record.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">End</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">Indicates the planned end date and time of the event. This field appears only if
            multiday events are enabled.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">Event Record Type</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">Contains the name of the field that determines which picklist values are
            available for the record. Available in Professional, Enterprise, Unlimited,
            Performance, and Developer Editions.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">Last Modified By</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">Contains the name of the user who last changed the event, including the
            modification date and time. Read only.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">Name</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 "><span id="event_fields_lex__EventNameDef"><a name="event_fields_lex__EventNameDef"><!-- --></a>Contains the name of the contact or lead related to the
              event. If Shared Activities is enabled in your org, a user can relate up to 50
              contacts to a non-recurring event.</span><span id="event_fields_lex__DisplayReadPerm"><a name="event_fields_lex__DisplayReadPerm"><!-- --></a>This field is visible only to users with the “Read”
              permission for contacts and leads.</span> Relating a contact to an event can affect
            the account to which Salesforce relates the event. See the <samp class="parmname">Related
              To</samp> field.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">Location</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">Indicates the location of the event.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">Phone</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">Contains the phone number of the contact or lead related to the event. This field
            is filled in with the value from the related contact or lead record.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">Private</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">Indicates whether users other than the event owner can see the event details when
            viewing the event owner’s calendar. However, users with the “View All Data” or
            “Modify All Data” permission see private event details in reports and searches or when
            viewing other users’ calendars. Exported data files always contain private
            events. Events with invitees and events being added or changed in another
            user’s calendar can’t be marked private. Private events can’t be related to
            other records.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">Public</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">
            <p>This checkbox lets a user specify whether a past event is visible in the
              Self-Service portal.Starting with Spring ’12, the Self-Service portal isn’t available
              for new Salesforce orgs. Existing orgs continue to have access to the Self-Service
              portal.</p>
            <p>If digital experiences are enabled in your org, the value in this field
              specifies whether the event is visible to external users in Experience Cloud sites.
              If an external user owns the event, that user sees the event in the site regardless
              of whether the event is marked public.</p>
            <p style="margin-bottom:0;">This field isn’t visible by default. A
              Salesforce admin can expose it.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">Related To</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">
            <p>Represents the record that the event is related to, such as an account, an opportunity, or a custom object. This field is available only when a user relates the event to a contact, not to a lead. The record is visible only to users with the “Read” permission for the type of record the event is related to.</p>
            <p>If you relate the event to an object other than an account, Salesforce determines the account on the event as follows.</p>
            <ul>
              <li>Suppose that a user relates the event to an opportunity, a contract, or a custom entity that belongs to an account. Salesforce uses that object’s account as the account for the event.</li>
              <li>Suppose that a user relates the event to some other object and also to a contact. Salesforce uses the primary contact’s account as the account for the event.</li>
              <li>If a user leaves the <samp class="parmname">Related To</samp> field empty, then Salesforce doesn’t relate an account to the event.</li>

              <li>If the <samp class="parmname">Related To</samp> field is empty or relates to an object
                without a parent account (such as a case), and the <samp class="parmname">Name</samp> field
                specifies a contact, Salesforce populates the event’s <samp class="parmname">Account</samp>
                field with that contact’s parent account. Otherwise, Salesforce doesn’t relate an
                account to the event. </li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">Repeat</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">By selecting this checkbox, a user can set up a series of recurring
            events.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">Show Time As</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">Determines how the event appears when other users view a user’s calendar: busy,
            out of office, or free.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">Start</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">Planned start date and time of event. This field appears only if multiday events
            are enabled.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">Subject</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">Contains the subject of the event.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">Time</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">Indicates the start time of a planned event. This field appears only if multiday
            events are disabled.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e62 ">
            <samp class="parmname">Type</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e65 ">Indicates the event type; for example, email or meeting. The limit for values in
            the picklist is 40 characters.</td>

        </tr>
      </tbody>
    </table>