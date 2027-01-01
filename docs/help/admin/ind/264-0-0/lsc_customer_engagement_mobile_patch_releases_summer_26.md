---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ddff094281b23786dd73066737795ed696dd6f4c80f5d138ef2e41ee40c3b68
title: Patch Releases Summer `26
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_mobile_patch_releases_summer_26.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_mobile_patch_releases_summer_26.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abcaa2f45a2e62662f7166d163a789698eeca3e7d84207989b7efc7e076b565d
description: We release patches periodically. Check back here for information on each Summer `26 patch release for the Life Sciences Cloud mobile app.
products:
  - Life Sciences
release: "264"
---
# Patch Releases Summer \`26

We release patches periodically. Check back here for information on each Summer \`26 patch release for the Life Sciences Cloud mobile app.

## Summer '26 Release and Monthly Releases

To view the release notes for Summer '26, see [Life Sciences](https://help.salesforce.com/s/articleView?id=release-notes.rn_lifesciences.htm&release=262&type=5&language=en_US).

We released several Life Sciences features and changes on a monthly basis during Summer '26. To learn about them, see [Life Sciences Features Released by Month](https://help.salesforce.com/s/articleView?id=release-notes.rn_life_sciences_monthly.htm&release=262&type=5&language=en_US).

To view patch release notes for the Life Sciences Cloud for Customer Engagement package, see [Patch Releases Summer \`26](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_package_patch_releases_summer_26.htm&release=264.0.0&type=5 "We release patches periodically. Check back here for information on each Summer `26 patch release for the Life Sciences Cloud for Customer Engagement package.").

## Version 262.10.1

This patch contains fixes to ensure that the Life Sciences Cloud mobile app features work correctly.

  
| Feature | Issue | Description |
| --- | --- | --- |
| Synchronization Management | Mobile sync generated duplicate Visit and child records when a user saved their changes during an active background sync. | Resolved the background sync issue to ensure edits successfully update the existing Visit record without creating duplicate entries. |

## Version 262.10.0

This patch contains fixes to ensure that the Life Sciences Cloud mobile app features work correctly.

  
| Feature | Issue | Description |
| --- | --- | --- |
| Medical Inquiry | When Key Account Manager (KAM) users created a new inquiry, the Life Sciences Cloud mobile app became unresponsive | The issue is now resolved, allowing KAM users to create new inquiries without the app freezing. |
| General | Some users of the Life Sciences Cloud iOS mobile app experienced unexpected app crashes. | The iOS mobile app now includes a targeted crash fix that improves app stability for users. |

## Version 262.9.0

This patch contains fixes to ensure that the Life Sciences Cloud mobile app features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181410e191">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181410e194">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181410e197">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d181410e191 ">Account Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">An account created in the mobile Search Before Create workflow continued to appear
              unaligned after its DCR was approved, repeatedly prompting users to align it.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">Approved accounts now sync updated territory alignments to mobile, removing
              unnecessary prompts to realign the account.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">Creating an account and related records from the offline mobile Search Before Create
              workflow with approval-on-create disabled created child data change requests without linking
              them to the parent account request.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">Child data change requests for related healthcare providers, addresses, affiliations,
              and specialties now store the parent account request ID, maintaining proper request
              hierarchy.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">Custom Person Account columns in mobile account lists displayed technical field API
              names instead of field labels, and HCP specialties appeared as API codes rather than display
              labels.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">The mobile app now resolves Person Account field labels from related Contact metadata
              and displays specialty codes as their configured display names.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">HCP advanced search could hide configured name fields, mark an optional Name field as
              required, or return an error for a Name-only search.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">Mobile search forms now display Person Account fields consistently with the web
              experience and provide clear search prompts for first name, last name, or NPI search
              criteria.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e191 ">Calendar</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">Dragging visits to create or reschedule them in calendar was slow, triggered frequent
              calendar refreshes, or applied scheduling conflict rules that differed from the Visit
              page.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">Calendar now uses standard visit validation rules, honors configured warning and error
              settings, minimizes redundant data processing, and refreshes the calendar
              efficiently.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="14" style="vertical-align:top;" headers="d181410e191 ">Event Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">The Managed Event expense grid was cut off on iPad displays, making expense details
              and allocation controls difficult to view and manage.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">The grid now uses responsive column layout and consistent spacing, and the allocation
              window matches the active app theme.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">Custom labels and translations for Managed Event participant actions weren't reflected
              in the mobile app.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">Participant action custom labels like Attendee, Colleague, Expert, Non-Profiled
              Attendee, and Write, now correctly display their configured custom labels.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">The Managed Event resource workflow displayed addresses for unrelated accounts and
              included location types not applicable to events.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">Addresses are now filtered to the selected account, and account locations are limited
              to applicable event venues.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">The record type was missing when creating a Managed Event on iPad, and record type
              mappings failed to populate or save the corresponding event type.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">Available record types now appear correctly during event creation, and selected record
              type mappings correctly populate and save to the Managed Event record.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">The affiliation action could remain hidden in the Managed Event attendee view even
              when HCP-HCO affiliations were enabled.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">The mobile app now reads the current Managed Event affiliation setting and displays
              the affiliation action when configured.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">The Select Colleague screen could list all active users, including HCP and HCO records
              that weren't eligible colleagues.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">The Select Colleague screen now filters the user list to display only eligible
              internal user accounts.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">Managed Event presentations were available only in preview mode, preventing
              presentation activity and clickstream data from being captured.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">Users can now tap presentation thumbnails to open them in Play mode, allowing the app
              to record presentation activity and clickstream data directly against the event.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">The Subject lookup for a Managed Event displayed subjects intended for other uses,
              including base and system-generated records.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">The subject lookup now filters out system-generated and non-event records, displaying
              only subjects configured for Managed Events.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">The mobile sign-in sheet ignored configured attendee field sets and lock-screen
              settings.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">Signature capture now reads these values directly from the Managed Event
              configuration, regardless of unrelated feature settings, and displays the configured columns
              and lock controls.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">The Distribution Type field in Managed Event expenses displayed a different label on
              iPad than on the desktop site.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">The mobile expense view now uses the current configured field label for a consistent
              experience across interfaces.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">The Managed Event Account Attendees window on iPad omitted Search Before Create
              options, preventing users from creating an account from the attendee workflow.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">The attendee search workflow on iPad now incorporates configured search settings and
              field sets, enabling advanced search and account creation directly from the window.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">Confirming an HCO or venue resource didn't populate the related location and address
              on the parent Managed Event.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">When a resource reaches confirmed status, its location and address details are copied
              to the parent Managed Event and preserved across synchronization.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">Adding a non-profiled attendee could assign an unavailable invited participant
              response, and adding an attendee could fail because the app couldn't synchronize an address
              text field.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">Attendee creation now uses valid participant-response values and correctly handles
              attendee address data during synchronization.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">Users could not add colleagues to a managed event.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">Fixed the underlying issue and users can now add colleagues to a managed
              event.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d181410e191 ">General</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">URL-addressable Lightning web components (LWC) on home pages or custom tabs failed to
              render when a namespace was added to a component name more than once.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">The mobile app now recognizes names that already include a namespace and consistently
              resolves the correct component name.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">Text entered in a rich text area on a dynamically rendered page could be lost when
              users saved the record on iPad.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">The rich text editor now reliably captures and syncs text entries so that edits are
              preserved and displayed after saving.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">Pending mobile updates waiting to synchronize were not reapplied after a download
              sync, causing records to appear to revert to older server values.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">Pending local changes are now reapplied immediately after synchronization so edits
              remain visible until fully processed by the server.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">Lightning web component (LWC) actions placed in a record highlight panel were not
              prefetched during metadata synchronization and were unavailable offline.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">Metadata synchronization now automatically caches highlight panel component actions,
              making them available offline.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e191 ">Sales Data</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">Dashboard report tiles that displayed data in Lightning Experience could appear blank
              or show no data.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">Dashboard requests now use the current supported API behavior, tolerate incomplete
              component data, and display report tables with corrected sizing and alignment.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e191 ">Surveys</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">Selecting the survey action from a Managed Event failed because the mobile app used an
              outdated workflow component name and parameters.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">The survey action now connects to current survey components, allowing survey forms to
              open smoothly from Managed Events.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d181410e191 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">Visit record types on mobile displayed alphabetically or defaulted based on database
              order rather than following the sort order configured in Visit Record Type Mappings.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">The mapped visit record types are now displayed in their sort order and default to the
              primary mapped type while preserving default settings for unmapped accounts.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">The custom Agentforce interface continued to display an incorrect agent label after
              switching to a different agent.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">The interface now refreshes immediately upon switching to display the name and label
              of the selected agent.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e194 ">The Add Discussion action remained available after a default discussion was created,
              even when the discussion record type was configured to allow only one discussion.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e197 ">The action is now hidden when a discussion already exists and Limit to 1 Discussion is
              enabled.</td>

          </tr>
        </tbody>
      </table>

## Version 262.8.0

This patch contains fixes to ensure that the Life Sciences Cloud mobile app features work correctly.

  
| Feature | Issue | Description |
| --- | --- | --- |
| General | URL-addressable Lightning Web Components (LWCs) that weren't configured as quick actions didn't load correctly on the home page. | Fixed the rendering process for URL-addressable LWCs so they load correctly now. |

## Version 262.6.0

This patch contains fixes to ensure that the Life Sciences Cloud mobile app features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181410e559">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181410e562">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181410e565">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d181410e559 ">Account Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">The Edit action was not appearing on the Account Territory Fields component for users
              with edit permissions.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Updated component permission evaluation to render the Edit action on the Account
              Territory Fields component.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">Renamed custom field labels for Contact Point Address and Contact Point Email weren't
              updated after syncing metadata.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Updated metadata sync processing so renamed custom field labels now display
              correctly.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">Device sync transaction payloads for Account Filters included unnecessary column label
              data, increasing file size and slowing down syncs.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Removed redundant column label data from device sync files to reduce data size and
              speed up syncing.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">Editing Contact Point Email or Contact Point Phone records directly from the details
              page allowed multiple records to be incorrectly set as Primary.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Added validation rules to detail pages to ensure only one contact point can be set as
              Primary at a time.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">The Business License section appeared in the filter field picker even when the field
              set was configured as None in the Admin Console.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Updated filter settings so the Business License section is correctly hidden when set
              to None.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">The Account detail page displayed raw picklist API codes instead of human-readable
              labels in the Specialties section.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Updated specialty field rendering logic to resolve and display localized picklist
              labels instead of API values.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e559 ">Account Search</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">Standard fields such as Phone Numbers, Social Identifiers, and National Provider
              Identifiers were missing from Advanced Search results when querying business
              licenses.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Updated search result layouts to display all configured standard fields for business
              license searches.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e559 ">Activity Timeline</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">Multiple Account and Activity Timeline screens on iPad displayed hard-coded English
              strings and inconsistent date formats. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Fixed the localization issues and standardized date formatting across Account tabs,
              rating options, and Activity Timeline calendar filters.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e559 ">Calendar</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">Submitted visits temporarily appeared as Completed on the calendar before reverting to
              Planned status after a sync, causing status discrepancies and duplicate entries.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Unified visit completion status detection across calendar views, previews, and record
              editing checks to maintain consistent Completed status even when synchronization is
              pending.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d181410e559 ">Event Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">Actions were displayed inconsistently in Participant Type related lists. Some
              participant types were missing edit and delete icons, while others had non-functional delete
              options. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Updated participant related list rendering to display edit and delete icons
              consistently based on user permissions and restored record deletion functionality.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">Adding attendees to Managed Events caused sync transactions to stall in In Progress
              status, resulting in duplicate attendee creation during subsequent manual syncs.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Updated attendee invitation count validation rules to prevent sync transaction stalls
              and duplicate record creation.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">The Subject Assignment component displayed a basic record creation form instead of the
              interactive subject selection table available on desktop site.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Implemented the interactive subject selection table component to provide consistent
              user experience.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">The Sign In Sheet Table exhibited styling discrepancies, including missing header
              backgrounds, incorrect table background colors, and typography non-compliance with design
              standards.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Updated Sign In Sheet Table styling and typography to strictly adhere to standard
              Salesforce Lightning Design System (SLDS) guidelines.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">Adding a Write-In attendee with a Participant Response Type of Invited to a Managed
              Event caused synchronization transactions to fail.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Updated the synchronization logic for Write-In attendees with Invited response status
              to ensure successful server synchronization.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">Synchronization transactions failed when adding an existing event participant a second
              time under a different Participant Type.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Updated synchronization logic to validate and synchronize duplicate participant
              records added with different participant roles.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">When adding colleagues or experts, an unnecessary System Generated Filter button was
              displayed that generated permission error messages.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Removed the unnecessary filter button from the selection interface to match desktop
              site behavior and eliminate error messages.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">Action buttons to add subject, participants, or estimated expenses were missing on
              newly created Managed Events until a manual sync was performed.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Updated event page initialization to render all configured action buttons immediately
              upon record creation without requiring a manual sync.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">The Done button on the Sign In Detail screen remained disabled even after capturing a
              signature. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Updated the button styling logic so the Done button enabled after a signature is
              captured.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">The checklist popover on the Financials/Expenses tab didn't match standard UI
              patterns.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Updated checklist popover styling and alignment to conform to standard application UI
              patterns.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">The Uneven Allocation toggle was missing from the Allocate Expense screen, preventing
              users from splitting expenses unevenly among attendees.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Added the Uneven Allocation toggle to the Allocate Expense screen.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e559 ">General</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">Hyperlinks in Rich Text components did not respond to single taps and could only be
              opened with a long press.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Updated Rich Text components so external and new-window links open with a single
              tap.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e559 ">Key Account Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">The Edit action was missing for Assessment Task records accessed from the Action Plan
              related list under Account Plan Objectives. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Enabled the Edit action for Assessment Task records in Account Plan related
              list.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e559 ">Surveys</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">The survey screen experienced layout flickering, vertical jitter on rating selection,
              and unexpected scrolling when changing question inputs.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Improved native input rendering for survey components to eliminate flickering and
              jitter, ensuring stable screen positions during updates.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d181410e559 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">Tapping Add Discussion on the Visit Detail caused an error for users with only one
              assigned record type.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Fixed the background caching error so the discussion form fields now load and appear
              correctly.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">Sync transactions relied on redundant workaround logic to bypass backend validation
              triggers.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Streamlined sync transaction routines by removing legacy client-side workarounds,
              resulting in faster and more reliable synchronization.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">The Edit Visitors button was hidden when visibility rules were applied, and the
              visitor selection modal failed to preselect existing visitors beyond the first page, leading
              to duplicate record creation. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Updated the component visibility rule evaluation so the Edit Visitors button appears
              correctly, and ensured all existing visitors are preselected.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e562 ">The Next Visit Objective Type picklist on Provider Visits on iPad displayed all field
              picklist values instead of restricting values based on the assigned record type. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e565 ">Corrected metadata record type resolution for Provider Visits to ensure picklist
              values are properly filtered according to configured record type restrictions.</td>

          </tr>
        </tbody>
      </table>

## Version 262.4.0

This patch contains fixes to ensure that the Life Sciences Cloud mobile app features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181410e872">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181410e875">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181410e878">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e872 ">Consent Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e875 ">The Capture Consent quick action was missing from the Visit detail page. Although the
              quick action was configured for Account and Visit creation flows, it was inadvertently
              omitted from the Visit Record page.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e878 ">Added the Capture Consent quick action layout and metadata configuration to the Visit
              Record page. Verified that metadata access and SOQL queries run properly in the mobile at
              run time to prevent layout loading errors.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d181410e872 ">General</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e875 ">High volumes of uncompressed log uploads from the iOS app caused excessive daily API
              usage and high server error rates (HTTP 503).</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e878 ">Refactored log upload logic to batch logs at 200 records per API call and enabled gzip
              compression, keeping payload sizes well within platform limits. Added bounded retry handling
              for HTTP 429, 503, and 504 status codes to prevent request storms and protect the daily API
              quota while preventing log loss.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e875 ">Uploading databases larger than 1 GB from an iPad crashed the app due to a Firebase
              Performance NSURLSession instrumentation conflict that triggered a duplicate call to the URL
              session completion handler.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e878 ">Fixed the completion handler invocation in SFRestAPI.send to prevent double-execution
              during large payload transfers.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e872 ">Sync Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e875 ">When Enhanced Mobile Sync was enabled, visit data (including samples, DTP, marketing
              items, and select addresses) was missing from the Visit SPA view.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e878 ">Corrected the Enhanced Mobile Sync database-mapping logic so all record fields are
              fully captured during bulk uploads, preventing sparse fields from saving as NULL. Also,
              removed redundant key transformations to streamline sync performance.</td>

          </tr>
        </tbody>
      </table>

## Version 262.2.0

This patch contains fixes to ensure that the Life Sciences Cloud mobile app features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181410e956">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181410e959">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181410e962">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e956 ">Calendar</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">In the Calendar view, account names weren't using the Custom Formula field
              configuration.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Updated the account name configuration lookup so the calendar view correctly reads and
              renders custom formula field definitions.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d181410e956 ">Event Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">Managed events created outside business hours saved locally but consistently failed
              during server sync.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Enforced client-side business hours validation during event creation and editing,
              showing an immediate error message on the mobile app to prevent non-syncable records from
              saving.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">Users were unable to complete expense-related tasks on Managed Events due to a
              permission validation failure on Estimated Expense records.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Corrected the entity association logic for expense workflows to ensure permission
              checks succeed and users can complete expense operations on Managed Events.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">Users experienced an error during initial data synchronization after logging into the
              mobile application, requiring them to manually tap Retry.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Improved initial sync initialization and error handling so that first-time log-ins
              complete data synchronization smoothly without manual intervention.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">Tapping the Print button on a Managed Event Sign-In Sheet on iPad redirected to a
              browser with a "Page does not exist" error.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Integrated native iPad printing capabilities into the mobile app, allowing users to
              print or save event sign-in sheets directly without redirection.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">On Managed Event records, content on the Related tab was overlapped and obstructed by
              the Subject Assignment section. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Adjusted page layout positioning and scrolling boundaries to ensure all related
              records are fully visible and accessible on mobile.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">Attendees added to a Managed Event on web didn't display in the mobile app, causing
              attendee status discrepancies.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Updated data synchronization logic to ensure attendees added on web properly sync and
              reflect accurately on mobile.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">Managed Events could be saved with an End Date and Time earlier than the Start Date
              and Time, resulting in synchronization errors.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Added client-side date and time validation to prevent saving events with invalid time
              ranges and display an immediate validation message.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">Managed Events created during Time Off Territory (TOT) periods could be saved without
              warning, failing only when submitted for approval later. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Enforced Time Off Territory (TOT) overlap validation during event creation and editing
              on mobile to inform users of schedule conflicts immediately.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">Users couldn't add colleagues to Managed Events due to an inaccessible field error on
              Participant Role. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Updated field accessibility handling for Participant Role, allowing users to
              successfully add colleagues to Managed Events.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">Tapping the Save button didn't submit or save changes when editing details on a
              Managed Event record on mobile.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Updated mobile event configuration mappings and event handlers to ensure updates to
              Managed Event details are properly saved.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">The Sign In Sheet on Managed Events didn't indicate when an attendee was already
              signed in, allowing duplicate sign-in entries.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Added clear visual status indicators and disabled the Sign In button for previously
              signed-in attendees to prevent duplicate entries.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d181410e956 ">General</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">The Account tab was taking over two minutes to load in environments with large account
              datasets.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Optimized mobile query execution, data caching, and implemented incremental loading
              for the Account tab. Account lists now load within expected time frames. </td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">The app was crashing immediately after a data sync.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Enhanced error handling and memory management within the sync completion workflow,
              preventing app crashes and ensuring stable background sync processing across large
              datasets.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">The mobile app crashed unexpectedly when downloading Content Version files (CLM
              documents).</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Updated underlying mobile SDK dependencies to resolve the download failure and ensure
              app stability when opening CLM documents.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">Admin Console settings configured for the mobile application (such as View Online,
              default browser, and Kanban view) were not being enforced on iPad devices.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Fixed setting persistence and configuration decoding to ensure that all Mobile Admin
              Console settings are accurately applied on iPad.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">Records updated while working offline didn't immediately reflect updated data in
              Mobile Lightning Web Components (LWCs).</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Corrected offline cache invalidation and component re-rendering to ensure Mobile LWCs
              accurately display modified data while offline.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e956 ">Intelligent Content</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">Opening the Email wizard from Account Quick Actions on iPad caused significant UI
              freezes due to unthrottled background template downloads. Furthermore, going to template
              selection before downloads finish showed an incorrect "Data Not Available" message.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Optimized background template downloading by limiting parallel network requests and
              fixing thread synchronization issues. Replaced the empty-state page with a clear download
              loading indicator to keep the UI smooth and responsive.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d181410e956 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">Reusing the same pre-defined prompt in Visit Agent during a single session failed to
              inject the utterance after closing and reopening the Agentforce window.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Corrected session state resetting so pre-defined Visit Agent prompts can be clicked
              and injected multiple times within the same session.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">Required field asterisks configured on Provider Visit Product Discussion page layouts
              didn't appear on the mobile Visit Engagement screen.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Updated mobile UI rendering to properly display required field indicators (*),
              aligning field validation visual cues between web and mobile.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">Page layout requirement rules for the Channel field on Visit records were not enforced
              on mobile, and the Schedule Next Visit dialog incorrectly enforced required field
              checks.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Enforced page layout validation rules for the Channel field on Visit records, and
              updated the Schedule Next Visit window so the Channel field remains editable without being
              required, matching web behavior.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">Pre-Provider Visit Notes were not carried over from the last submitted Visit when
              creating a new Visit for an Account. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Updated Visit creation logic to automatically populate Pre-Provider Visit Notes from
              the previous Visit's objectives, maintaining field precedence rules and matching web
              behavior.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">On iPad devices connected to an external mouse and keyboard, clicking the overflow
              menu button on the Visit Engagement page caused the cursor to jump away, preventing
              selection.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Fixed pointer interaction handling on header components so users can seamlessly
              interact with overflow menus when using an external mouse on iPad.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">The mobile app crashed when submitting a Provider Visit if the Planned Start Time was
              set later than the Planned End Time.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Added time range validation checks to gracefully handle inverted time ranges and
              display a validation error instead of causing an app crash.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">When an iPad device language was set to a non-English locale, attempting to save a
              Visit on a weekday displayed an error stating the visit must be scheduled on a working
              weekday.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Updated working weekday validation to evaluate date components using Salesforce user
              locale settings instead of device language settings, allowing visits to be saved on working
              weekdays.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e959 ">Selecting a related address for a new Visit on mobile didn't automatically populate
              the Parent Organization ID upon initial selection.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d181410e962 ">Updated address selection logic to immediately resolve and populate the Parent
              Organization ID without requiring page refreshes.</td>

          </tr>
        </tbody>
      </table>