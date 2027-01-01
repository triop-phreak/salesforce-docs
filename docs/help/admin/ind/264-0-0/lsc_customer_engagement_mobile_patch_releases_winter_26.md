---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 328f01cf47c2cc499a564ae9f6f1a3440ec7872f1f56e3f1bad004face56a75b
title: Patch Releases Winter `26
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_mobile_patch_releases_winter_26.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_mobile_patch_releases_winter_26.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c55fcf5c46e4308b2407a5b4200288a321e945c6a91a85549fede44be388f5ae
description: We release patches periodically. Check back here for information on each Winter `26 patch release for the Life Sciences Cloud mobile app.
products:
  - Life Sciences
release: "264"
---
# Patch Releases Winter \`26

We release patches periodically. Check back here for information on each Winter \`26 patch release for the Life Sciences Cloud mobile app.

## Version 258.15.0

This patch contains fixes to ensure that the Life Sciences Cloud mobile app features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d176040e46">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d176040e49">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d176040e52">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d176040e46 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e49 ">In the Visit Information section on the Visit Engagement page (Mobile), a custom
              picklist filters correctly by the controlling field, but doesn’t filter by the selected
              Record Type. As a result, users see values that should not be available for that Record
              Type.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e52 ">A custom picklist in the Visit Information section on the Visit Engagement page
              (Mobile) now respects record type restrictions and displays only applicable values.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e49 ">The Visit Information section on the Attendee Visit Engagement page (Mobile) should be
              read-only, but it’s currently editable for users.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e52 ">The Visit Information section on the Attendee Visit Engagement screen (Mobile) is now
              read-only.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e49 ">The multi-select picklist field type wasn't supported for Product Discussions.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e52 ">The multi-select picklist field type now displays correctly in the Product Discussions
              section of the Visit Engagement page.</td>

          </tr>
        </tbody>
      </table>

## Version 258.14.0

This patch contains fixes to ensure that the Life Sciences Cloud mobile app features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d176040e115">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d176040e118">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d176040e121">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d176040e115 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e118 ">In the Advanced Account Search from the Switch Account link on a Visit Engagement
              page, the Type, Lists, and Filters weren't displayed.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e121 ">The issue is fixed so that the appropriate lists and filters selectors are displayed
              in Advanced Account Search.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e118 ">Creating a visit with over 20 attendees resulted in this error:
              "common.exception.ApiException: We couldn't perform the action because this visit is signed
              and locked."</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e121 ">Visits with more than 20 attendees now save correctly.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e118 ">After capturing a signature, the Floating Action Button (FAB) incorrectly disappears
              from the bottom-right corner of the page.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e121 ">The floating action button remains at the bottom of the page after a signature is
              captured.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e115 ">General</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e118 ">The mobile app was crashing at startup because Intelligent Content was attempting to
              access database and background services before they had finished initializing.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e121 ">Delayed the initialization of the Intelligent Content until the user manually opens
              the tab to ensure all required services are ready for use.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e115 ">Key Account Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e118 ">The Account Plan Participant records on the mobile weren’t syncing with the
              web.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e121 ">The issue has been fixed and Account Plan Participant records on the mobile are now
              syncing with the web as expected.</td>

          </tr>
        </tbody>
      </table>

## Version 258.13.0

This patch contains fixes to ensure that the Life Sciences Cloud mobile app features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d176040e208">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d176040e211">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d176040e214">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e208 ">Home Page</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e211 ">In the Up Next component on the home page, all day general events didn’t appear on the
              correct date.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e214 ">All day general events now show up on the correct date in the Up Next agenda on the
              home page.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d176040e208 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e211 ">When creating a visit, validation was skipped when the Time Off Territory Rules
              setting was turned off, causing all appointments that overlapped with scheduled downtime to
              be blocked.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e214 ">The Time Off Territory Rules setting is now checked when creating a visit.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e211 ">Trying to start a visit a few minutes early failed with the error "Visit Date and Time
              cannot be in the future."</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e214 ">Visits can now be started in advance.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e211 ">Creating a visit with many activities could take 40-50 seconds.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e214 ">The time to create a visit is significantly shorter.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e211 ">Updating visit attendees and deleting visits on mobile would cause Device Sync
              Transaction (DST) errors even though the operations were successful.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e214 ">Errors are no longer shown when a visit is successfully updated.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e211 ">A Device Sync Transaction (DST) error would occur when a user had only read access to
              custom fields on a record, or if the Private API was enabled in a client org.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e214 ">Field level access is now checked correctly for custom fields. Also, client orgs
              should not have the Private API enabled in order to prevent this issue from happening with
              fields such as MayEdit and IsLocked which are added to pages automatically.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e211 ">Reps could delete an attendee visit that's already signed from the Attendee section of
              the Visit.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e214 ">The option to delete an attendee is no longer available after the visit is
              signed.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e211 ">Custom objects weren't being displayed on mobile.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e214 ">The mobile app now correctly displays custom objects.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e208 ">Medical Inquiry</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e211 ">Even after an Inquiry record was submitted, the record stayed in draft status.
              “Contact Info” was erroneously displayed as “Response Contact Point Record ID”. Users were
              also unable to scroll through Contact Point Email and Contact Point Phone records and select
              the last two records.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e214 ">These issues have been fixed. The label has been corrected, the Inquiry record
              displays the correct status, and users can scroll through and select Contact Point Email and
              Contact Point Phone records as expected.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e208 ">Lists and Filters</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e211 ">When users sorted accounts by next visit or last visit date, the list showed no
              results.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e214 ">The sort criteria for Next Visit or Last Visit date was fixed, and the correct
              accounts now display when these options are selected.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e208 ">General</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e211 ">When users changed the user language and device language, translations didn’t load in
              the Life Sciences Cloud mobile app on iPads.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e214 ">Now translations load in the Life Sciences Cloud mobile app on iPads.</td>

          </tr>
        </tbody>
      </table>

## Version 258.12.0

This patch contains fixes to ensure that the Life Sciences Cloud mobile app features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d176040e362">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d176040e365">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d176040e368">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e362 ">Agentforce</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e365 ">The Agentforce window is missing in the Tableau Next metrics view.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e368 ">The Agentforce window is now available in the Tableau Next metrics view.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d176040e362 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e365 ">For General Events, if the event was set to All Day the wrong date and time would be
              displayed.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e368 ">The correct date and time is now displayed for All Day General Events.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e365 ">It was possible to schedule a visit during the Visit Conflict Validation Period even
              when the validation mode is set to error.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e368 ">Visits can no longer be scheduled during a Visit Conflict Validation Period if the
              Visit Conflict Validation Mode is set to Error.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e365 ">Even if a Sample Limit Template wasn't assigned to a sample product, you could still
              see a sample limit error on the Visit Engagement.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e368 ">An error is no longer shown for products if the Sample Limit Template isn't
              assigned.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e365 ">Links shown by Agentforce in the Agentforce conversational window didn't work.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e368 ">Links shown in the Agentforce conversational window are now clickable.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e365 ">An SDL License Validation error would occur for Life Science Marketable Products that
              didn't have a State Distributor License Category populated.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e368 ">An SDL License Validation no longer occurs for sample products that don't have SDL
              categories.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e365 "> The View Online quick action on the Visit record page would fail with the message
              "This Action is only meant for Mobile App".</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e368 ">The View Online quick action now works correctly on mobile.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e365 ">The Inquiry quick action from the Visit record page didn't display the Case ID, or
              allow users to modify the Case field manually.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e368 ">The Inquiry quick action now works correctly, displaying the Case ID and allowing
              users to modify the Case field manually.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e362 ">General</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e365 ">Users didn't always know when new versions of the Life Sciences Cloud Mobile app were
              available.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e368 ">Users now get alerts when there’s a new version of the Life Sciences Cloud Mobile app
              available in the app store, and they have 7 days to upgrade to the latest version.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e362 ">Home Page</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e365 ">On the home page in the Life Sciences Cloud Mobile app, the incorrect date shows for
              general events.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e368 ">Now, general events show the correct date on the home page in the Life Sciences Cloud
              Mobile app.</td>

          </tr>
        </tbody>
      </table>

## Version 258.11.0

This patch contains fixes to ensure that the Life Sciences Cloud mobile app features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d176040e504">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d176040e507">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d176040e510">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e504 ">Synchronization Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">Text in the DeviceSyncSummary payload was mislabeled as OCEDBSize.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">In the DeviceSyncSummary payload, text is now correctly labeled DBSize.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e504 ">Account Plan</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">Users couldn't import goal definitions onto account plans or create account plan
              objectives.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">Users can now import goal definitions onto account plans and create account plan
              objectives.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e504 ">Activity Timeline</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">When the Address filter was applied on the Activity Timeline tab, no records were
              displayed.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">The Address filter on the Activity Timeline tab has been fixed and now correctly
              returns all relevant activity records that match the selected address criteria.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d176040e504 ">Activity Plans</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">The Activity Plans widget wasn’t appearing in the mobile app.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">The Activity Plans widget now appears in the mobile app.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">In the Activity Plans widget, the Non-Product Cumulative value wasn’t appearing in the
              dropdown.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">The Non-Product Cumulative value now appears in the dropdown for Activity.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e504 ">Affiliations</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">The Affiliation tab was taking too long to load. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">Fixed the underlying issue. Now the Affiliations tab loads immediately.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e504 ">Planner</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">When creating a visit from the Calendar, the visit duration incorrectly defaults to 30
              minutes even though a specific default duration has been defined.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">
              <p>The visit now correctly uses the defined default visit durations when creating a visit
                from the Calendar.</p>
              <ul>
                <li>If a default duration is defined, the defined duration is used.</li>

                <li>If no default duration is defined, the visit duration defaults to 30 minutes.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="14" style="vertical-align:top;" headers="d176040e504 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">Labels for "Content &amp; Samples" weren't shown in the sidebars of visit screens for
              Medical Science Liaison (MSL) users. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">Labels for "Content &amp; Samples" are now shown correctly on visit screens for MSL
              users. </td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">Custom fields weren't displayed on the edit page and on Visit records.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">Custom fields are now shown correctly on the edit page and on Visit records.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">When a Child Visit contained a sample or DTP with a Mandatory Signature requirement
              and user selected Submit on the Parent Visit, an error was shown indicating the signature or
              DocumentId wasn't captured for the attendee.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">Selecting Submit on a Parent Visit works correctly when a Child Visit contains a
              sample or DTP with a Mandatory Signature requirement.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">When a remote visit was created with a child attendee, after the remote session ended
              the child attendee visit and any added products were deleted.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">The child attendee visit record is now retained along with the added products.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">The signature screen wasn't displayed as a full window, allowing HCPs to see part of
              the application when they sign.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">The signature screen now displays as a full window.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">
              <p>Mobile Visits with large transactions such as more than twenty attendees, would fail
                with these messages.</p>
              <ul>
                <li>SYNC_SAVE_FAILED</li>

                <li>Something went wrong while saving the target record. We couldn't perform the action
                  because this visit is signed and locked.</li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">Mobile Visits with large transactions are now processed correctly.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">
              <p style="margin-bottom:0;">When a user submitted an ad hoc, remote visit, a second, duplicate visit record for the
                same time and channel would be created in completed status but containing no information,
                despite the original planned visit being correctly updated to completed status.</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">A single Visit record is now created following a remote engagement.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">The New Inquiry window would become unresponsive when launched from Inquiry action on
              a Visit Engagement page.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">The New Inquiry window now functions correctly.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">After an Attendee Visit Engagement was signed, the Direct to Practitioner sample
              details were still editable.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">After signing an Attendee Visit Engagement, sample details can't be changed.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">When the Contact Point Address Formula Field was set to None, the Place ID would
              display an ID instead of a complete address. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">The Place ID displays a complete address when the Contact Point Address Formula Field
              is set to None.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">For remote engagements, digital signatures weren't being saved correctly.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">Digital signatures are now saved correctly for remote engagements.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">Surveys completed from Mobile for Visits would appear under the Completed section of
              the corresponding records on the web, but not on mobile.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">Completed surveys now appear correctly on mobile.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">Samples and Direct to Practitioner related lists were displayed to Key Account Manager
              (KAM) users even when they shouldn't have been able to see them. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">KAM users no longer see the Samples and Direct to Practitioner related lists.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">When samples were added to the visit, license information related to the visit's place
              and shipping address were displayed on the signature page. When Direct to Practitioners
              (DTPs) were added to the visit, license information related to the visit's place and
              shipping address were displayed.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">The signature page now displays the correct license information when samples and
              Direct to Practitioners are added to a visit.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d176040e504 ">General</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">The Life Sciences Cloud Mobile app wasn’t available for distribution in
              France.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">The Life Sciences Cloud Mobile app is now available in France.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">Logging out of the Life Sciences Cloud Mobile app takes 2 minutes or longer.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">Users can now log out of the Life Sciences Cloud Mobile app without delay.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e504 ">Home Page</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e507 ">In some cases, the home page crashes when trying to refresh data for maps.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e510 ">The home page no longer crashes when refreshing map data.</td>

          </tr>
        </tbody>
      </table>

## Version 258.9.0

This patch contains fixes to ensure that the Life Sciences Cloud mobile app features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d176040e810">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d176040e813">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d176040e816">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e810 ">Search Before Create</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e813 ">When users click the Search Online button from the Accounts page, a blank screen
              appears instead of the search interface.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e816 ">Updated the configuration to permanently enable the advanced search layout, ensuring
              that the search page loads properly and consistently.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e810 ">Data Change Request</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e813 ">When records are updated from the mobile app, Data Change Request (DCR) are created.
              Admins encountered an error while approving these DCRs.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e816 ">Fixed the DCR approval logic to correctly process requests created from record updates
              made through the mobile app, enabling admins to approve them successfully.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e810 ">Home Page</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e813 ">In the Up Next component on the home page, the Edit Visit action opened the visit
              details in view mode instead of edit mode.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e816 ">The Edit Visit action now opens the page to edit visit details.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e810 ">Remote Engagement</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e813 ">Ending a remote engagement session resulted in the loss of the selected presentation
              and a failure to capture presentation metrics.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e816 ">The selected presentation and associated metrics are saved and recorded
              properly.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e810 ">Account Address</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e813 ">The State License Number shield icon appears on the Account List only if a contact
              point address is set on the Business License record, which was incorrect.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e816 ">Fixed the logic so the icon now correctly appears when a Business License record
              exists.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e810 ">External Search</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e813 ">Search for Business License records in Salesforce failed due to an outdated API
              endpoint.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e816 ">The code is updated to use the correct search API, resolving the endpoint failure and
              restoring a smooth search experience.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d176040e810 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e813 ">Validations were missing for sample limits when signing child visits. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e816 ">Added sample limits validations for child visits.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e813 ">Manual sync is failing after users created a visit or inquiry.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e816 ">Fixed the underlying database error that prevented syncs. Manual syncs for visits and
              inquiries are now succeeding.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e813 ">Visit creation is failing with an incorrect validation error. The user is prompted to
              select a batch, even though the Batch field is not required.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e816 ">Users can now create visits without a batch.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e810 ">Mobile-to-Web Sync</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e813 ">Transactions on the mobile app were failing to sync automatically to the web,
              requiring manual intervention.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e816 ">Fixed the sync issue.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e810 ">Time Off Territory</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e813 ">An incorrect validation error is shown when a user tries to create an overlapping
              event. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e816 ">Fixed the validation logic to show relevant errors.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e810 ">Activity Timeline</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e813 ">Field sets were not visible in the activity timeline.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e816 ">Fixed the visibility of field sets in the activity timeline.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d176040e810 ">Planner</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e813 ">The Day View field set values aren’t shown in the Visit tile on the calendar.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e816 ">Ensured that the Day View field set now picks fields from the Visit object.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e813 ">Incorrect warnings or errors are shown when a user tries to create a visit for an
              account that already has one scheduled within the period specified by the admin.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e816 ">Fixed the validation logic to show relevant warnings and errors.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e813 ">Incorrect best time values are shown when a user drags an account or account address
              to the calendar grid.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e816 ">Fixed the incorrect time values and resolved display errors in the calendar.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e810 ">Consent Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e813 ">When selecting consent for the first time, no channels were displayed until values
              were selected, leading to a confusing user experience.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e816 ">Reverted the feature to its previous state, displaying all configured channels from
              each subscription regardless of channel values being selected.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e810 ">Email</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e813 ">Consent subscriptions were opted out incorrectly after users sent an email.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e816 ">Fixed the issue to ensure that consent subscriptions remain intact, preventing
              unintended opt-outs after users send an email.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e810 ">Provider Card</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e813 ">In the Account tab, the provider card shows “Account Snapshot” instead of the graph
              name, and shows the NextProviderVisitDate field name instead of the visit details. It
              doesn’t show the preferred address, the sample eligibility details, and hides the best time
              to contact the provider when the corresponding record details aren’t available. Also, the
              card shows the KOL text item even if the conditions aren’t met.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e816 ">The provider card now displays the name of the ARC graph, upcoming visit details,
              preferred address, and the sample eligibility details. It no longer hides the Best Time to
              Contact element name when the corresponding record details aren’t available. Also, the card
              no longer shows the KOL text item when the specified conditions aren’t met.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e810 ">General</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e813 ">The mobile app is crashing when a user attempts to log out after entering the PIN. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e816 ">Fixed the issue to prevent the app from crashing when users log out after entering the
              PIN.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e810 ">Agentforce Home </td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e813 ">Tapping the primary chat box in the iOS Agentforce Home Welcome component resulted in
              an error on the Agentforce chat window.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176040e816 ">Now the chat box works as expected.</td>

          </tr>
        </tbody>
      </table>