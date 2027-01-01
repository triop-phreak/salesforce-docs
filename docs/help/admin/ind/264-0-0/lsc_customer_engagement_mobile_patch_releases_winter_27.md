---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fcf9942de678118729dda866c79d23eff577c429f1fe0beced5cd88f7ae9ed62
title: Patch Releases Winter `27
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_mobile_patch_releases_winter_27.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_mobile_patch_releases_winter_27.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d42edc03ba3318c5c1ab1cb0d1a8c88131c733fdb56a269b6db6b80c740c9c1
description: We release patches periodically. Check back here for information on each Winter `27 patch release for the Life Sciences Cloud mobile app.
products:
  - Life Sciences
release: "264"
---
# Patch Releases Winter \`27

We release patches periodically. Check back here for information on each Winter \`27 patch release for the Life Sciences Cloud mobile app.

## Winter \`27 Release and Monthly Releases

To view the release notes for Winter \`27, see [Life Sciences](https://help.salesforce.com/s/articleView?id=release-notes.salesforce_release_notes.htm&release=264&language=en_US).

To view patch release notes for the Life Sciences Cloud for Customer Engagement package, see [Patch Releases Winter \`27](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_package_patch_releases_winter_27.htm&release=264.0.0&type=5 "We release patches periodically. Check back here for information on each Winter `27 patch release for the Life Sciences Cloud for Customer Engagement package.").

## Version 264.10.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e69">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e72">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e75">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e69 ">Account Lists and Filters</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e72 ">The Activity Plans and Activity Plans with Weightages account lists didn't display the
              same configured columns or column order as the All account list.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e75 ">These lists now show the same configured columns and order as the All list, including
              the Progress column. </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e69 ">Account Ratings</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e72 ">While offline, custom Lightning web components showed read-only fields as editable,
              and changes to those fields were rejected during synchronization.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e75 ">Custom Lightning web components now show fields that users can't edit as read-only
              while offline.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e69 ">Activity Plans</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e72 ">Changing the Activity Type and Product combination in Activity Plans left the header
              showing the previous account count.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e75 ">The header now updates to show the number of accounts in the list when users change
              the Activity Type and Product combination.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e72 ">In the enhanced Activity Plan widget for account goal activity plans, products
              sometimes appeared in a progress category that didn't match their activity progress, and the
              Progress Over Time chart included canceled and planned activities, overstating
              progress.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e75 ">Products now appear in the correct progress category, and the Progress Over Time chart
              counts only activities in the configured completed statuses.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e69 ">Activity Timeline</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e72 ">When field reps rated an Intelligent Content presentation, the Activity Timeline
              counted the rating as an additional shared page.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e75 ">The Activity Timeline now counts only pages that were presented.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e69 ">Event Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e72 ">Adding experts with Add Experts Via Account Search removed existing contracted
              attendees from a managed event.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e75 ">Adding experts with Add Experts Via Account Search now retains existing contracted
              attendees while adding selected experts and removing experts cleared in the search.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e72 ">The Selected Location search for managed event resources listed only venue locations,
              so organizations using other location types saw an empty list.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e75 ">The Selected Location search now lists all location types, matching the desktop site,
              while address search remains limited to the selected account.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e69 ">Inquiry</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e72 ">When users submitted a new inquiry, the inquiry or its questions sometimes failed to
              synchronize after the case was routed, preventing users from accessing it.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e75 ">The case, inquiry, and questions are now saved before the case is submitted and
              routed.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e72 ">Users couldn't add files to a new draft inquiry until they performed a full
              synchronization.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e75 ">Users can now add files to a new draft inquiry before it synchronizes.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e69 ">Intelligent Content</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e72 ">In the Life Sciences Cloud mobile app presentation player, long or slow horizontal
              swipes didn't change the slide.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e75 ">The player now changes slides for horizontal swipes that meet the minimum
              speed.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e69 ">Notifications</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e72 ">After an admin deleted an app alert territory, users in that territory could still see
              its announcement, and editing one territory link on an announcement could remove access for
              other linked territories.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e75 ">Deleting or editing an app alert territory now updates announcement access only for
              that territory, and the change fails instead of saving if access can't be updated.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e69 ">Reports and Charts</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e72 ">On the Life Sciences Cloud mobile app, embedded dashboard cards on the Home page
              sometimes remained invisible if the dashboard refreshed before the cards came into
              view.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e75 ">Embedded dashboard cards now appear and remain visible on the Home page when the
              dashboard refreshes before they come into view.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e69 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e72 ">When field reps recorded a hand sample with one product item, the Signature Capture
              screen didn't show the product name unless they selected the product item again.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e75 ">The Signature Capture screen now shows the product name whether the product item is
              selected automatically or manually.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e72 ">When a validation rule prevented users from completing an assessment task, the Life
              Sciences Cloud mobile app showed a generic save error instead of the validation
              message.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e75 ">The app now shows the validation rule message or a standard validation error when the
              rule has no message.</td>

          </tr>
        </tbody>
      </table>

## Version 264.9.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e266">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e269">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e272">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e266 ">Account Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">When the Enforce Workplace Address Dependency setting was enabled, creating a hard
              affiliation between a healthcare provider and a healthcare organization failed and created
              duplicate or incomplete workplace addresses.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated hard affiliations to save and synchronize correctly when Enforce Workplace
              Address Dependency is enabled, without creating duplicate or incomplete workplace
              addresses.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">When field reps edited a record with a selected controlling checkbox, the dependent
              picklist remained enabled and showed values meant for a cleared checkbox.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated dependent picklists to follow the saved value of the controlling checkbox when
              a record is edited.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e266 ">Activity History</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">Assessment tasks didn't appear in an account's activity history.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated activity history to show assessment tasks for the account and open them when
              selected.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">The activity timeline showed fewer shared pages for Intelligent Content presentations
              and didn't list them.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated the activity timeline to show the correct number of shared pages and list
              them.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d41025e266 ">Activity Plan</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">For weighted territory goals, the activity plan details didn't list completed product
              detailing activities, even though the header included them in the count.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated the activity plan details to list completed product detailing activities for
              weighted territory goals.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">When a prorated target included decimal values, the activity plan details showed a
              different pace than the Home page for the same account goal measure.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated the activity plan details to show the same pace as the Home page when prorated
              targets include decimal values.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">In the Activity Plan Adjustment Request action, an adjustment type was labeled Add New
              Account To Plan instead of Set Goal Measure for Additional Activity Types.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated the adjustment type labels in the Activity Plan Adjustment Request
              action.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">After a manual synchronization, the enhanced Activity Plan Progress component on the
              Home page updated its rows but not the Last Updated time or the Progress Over Time chart
              until field reps closed and reopened the app.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated the enhanced Activity Plan Progress component to refresh the Last Updated time
              and the Progress Over Time chart after a manual synchronization.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">Field reps were able to save a Remove Account From Plan request with the Remove
              account from all activity plans option turned off, which then failed to synchronize.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated Remove Account From Plan to enable the Save button only after field reps turn
              on the Remove account from all activity plans option.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e266 ">Email</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">When a record's Files related list contained only a classic attachment, the list
              header showed an empty file count, and field reps couldn't open the attachment.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated the Files related list to show the correct count and open classic attachments.
              To open attachments, the object's Attachment Download Method must be set to Cache or
              Background.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">Opening a previously sent email from an account's activity timeline failed to display
              the email preview when the original email template wasn't stored on the device.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated the email preview to show the sent email content without requiring the
              original template.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d41025e266 ">Event Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">The Presentations tab on a managed event was empty when the organization didn't use a
              template type named Presentation for subject materials, preventing field reps from
              presenting them during the event.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated the Presentations tab to show presentations based on the template types
              selected in the Presentation Subject Material Template Types setting.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">When creating a managed event on someone else's behalf, field reps were able to select
              an inactive user or themselves, which prevented the event from being saved.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated managed events to prevent field reps from selecting themselves or an inactive
              user when creating an event on someone else's behalf.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">The Select Event Budget list on managed events showed no budgets, even when eligible
              budgets were available.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated the Select Event Budget list to show active budgets within the managed event's
              start and end dates.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">Assigning a subject to a draft managed event didn't add the subject's products to the
              event.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated managed events to add a subject's products when the subject is assigned,
              without duplicating existing products.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d41025e266 ">Lists and Filters</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">On the Accounts tab, when a list filter included a healthcare provider specialty
              condition, columns such as Specialties and Address were blank for every account.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated account lists to show the correct column values when a filter includes a
              healthcare provider specialty condition.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">The Create New Filter page showed no sections when all Available Field Sets were set
              to None, so field reps couldn't create account filters.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated the Create New Filter page to show all filter sections and fields when no
              Available Field Set is assigned.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">Sorting the account list by a custom account lookup column showed no records.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated account list sorting to show accounts when they're sorted by a custom account
              lookup column.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">Switching repeatedly between the account list and the map view caused the map to load
              slowly and the app to close unexpectedly.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Improved map view performance to prevent slow loading and unexpected app closures when
              field reps switch between the account list and the map view, and added status messages while
              accounts load or when no accounts have map locations.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d41025e266 ">Platform</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">Record page tabs with profile-based visibility rules were hidden even for users whose
              profile matched the rule.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated record page tabs to appear for users whose profile matches the visibility
              rule.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">When field reps created a follow-up task from an interaction, the Assigned To field
              was read-only, and the Reminder Set option didn't include a date and time field.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated follow-up tasks to let field reps change the Assigned To field and set a
              reminder date and time.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">A related list hidden by a visibility rule still loaded on the Related tab and showed
              an access restriction message.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated related lists hidden by visibility rules so that they remain hidden and don't
              load.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">After a session expired, the OK button in the Token Validity Expired message didn't
              respond, requiring field reps to force-close and relaunch the app to reach the login
              page.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated the OK button in the Token Validity Expired message to take field reps to the
              login page.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d41025e266 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">When a product's parent therapeutic area wasn't assigned to the territory, field reps
              couldn't add the territory-aligned brand product to a visit or save the visit with that
              product.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated visit product validation to allow territory-aligned brand products when their
              parent therapeutic area isn't assigned to the territory.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">When field reps added products to an attendee's visit after it was signed and before
              submitting the parent group visit, submitting samples for multiple products checked the
              sample quantity against another product's remaining inventory.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated group visits to check each product's sample quantity against that product's
              remaining inventory.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">The Next Scheduled Visit card in the visit editor didn't include the Delete
              action.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Added the Delete action to the Next Scheduled Visit card for field reps with
              permission to delete visits or provider visits.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e269 ">Saving a visit expense of 1,000 or more failed due to number formatting differences
              for users whose locale uses different number separators.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e272 ">Updated visit expenses to use the number format of the user's locale, so amounts of
              1,000 or more save successfully.</td>

          </tr>
        </tbody>
      </table>

## Version 264.8.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e576">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e579">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e582">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e576 ">Account Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e579 ">An unexpected closure occurred after field reps finished creating an account with
              Search Before Create and aligned it to a territory.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e582 ">Updated Search Before Create to prevent unexpected closures during account creation
              and territory alignment.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e576 ">Account Planning</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e579 ">On the Objectives tab of an account plan, the progress bar and percentage for action
              plans stayed at 0% after field reps completed and synchronized plan tasks, while the desktop
              site showed the correct value.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e582 ">Updated the Objectives tab to show the correct progress bar and percentage for action
              plans.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e576 ">General</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e579 ">On iPads with M-series chips, an unexpected shutdown occurred while briefing audio was
              being generated on the Home page and occurred again each time field reps relaunched.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e582 ">Updated briefing audio generation to prevent unexpected shutdowns during generation.
              If briefing audio isn't generated after two attempts, retries stop for that
              briefing.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d41025e576 ">Platform</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e579 ">Unexpected terminations occasionally occurred while requests were being sent to
              Salesforce.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e582 ">Updated request handling to prevent unexpected terminations while sending requests to
              Salesforce.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e579 ">An unexpected exit occurred when field reps dismissed a database error
              message.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e582 ">Updated the database error message to prevent unexpected exits when dismissing
              it.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e579 ">When a new version was released during the 7-day mandatory update period, the period
              restarted. As a result, field reps continued to use an older version beyond 7 days.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e582 ">Updated the mandatory update process so that releasing a new version doesn't restart
              the 7-day update period.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e579 ">An abrupt exit occurred when field reps were logged out because their session expired
              or was revoked.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e582 ">Updated the logout process to prevent abrupt exits when a session expires or is
              revoked.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e576 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e579 ">A sudden termination occurred when field reps opened an expense to add or edit
              it.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e582 ">Updated expenses to prevent sudden terminations when opening an expense to add or edit
              it.</td>

          </tr>
        </tbody>
      </table>

## Version 264.7.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e703">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e706">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e709">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d41025e703 ">Activity Plan</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e706 ">The Adjustment Reason list on the Activity Plan Adjustment Request page was empty, so
              field reps couldn’t select an adjustment reason.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e709 ">Updated the Adjustment Reason list to show configured values when field reps modify
              accounts in an activity plan adjustment request.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e706 ">On the Activity Plan By Product page, clicking View Details for a visit measure showed
              0 records for every product.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e709 ">Updated the View Details to skip the product filter when the measure doesn’t have a
              product field.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e706 ">On an activity plan with weighted territory goals, the enhanced Activity Plan widget
              showed items ahead of target under At Risk, and Current Pace in the Progress Over Time chart
              stayed at 0.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e709 ">Updated the pace calculation for activity plans with weighted territory goals so items
              appear under the correct pace tab and Current Pace reflects completed activities.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e703 ">Consent Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e706 ">Compliance statement disclaimers written in a rich text editor showed HTML tags
              instead of formatted text on the Consent tab.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e709 ">Updated the Consent tab to display disclaimers containing HTML as formatted
              text.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e703 ">Email</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e706 ">The Send Email recipient list showed No Response for email addresses and Manage Email
              didn't open the editor.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e709 ">Updated how the Life Sciences Cloud mobile app reads email consent so Send Email shows
              the same consent status and Manage Email opens as expected.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d41025e703 ">Event Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e706 ">Managed event workflow restrictions weren’t applied to subject assignments when the
              org had more than one workflow context type, allowing users to create and save assignments
              in stages that didn’t allow subject assignments.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e709 ">Updated workflow validation to check all workflow context types for managed events, so
              subject assignments follow the workflow rules for the event’s stage.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e706 ">The Presentation tab on a managed event was empty even when the event’s subject had
              presentations attached through subject material templates.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e709 ">Updated the Presentation tab to show all presentations linked to the event’s subject,
              regardless of the Template Type value.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e706 ">Returning to a managed event after opening a presentation caused the participant
              synchronization transaction to fail.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e709 ">Updated the Life Sciences Cloud mobile app so returning from a presentation doesn’t
              change participant attendance.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e706 ">The Launch Survey button on a managed event listed all invited surveys, including
              surveys with the Survey type.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e709 ">Updated the Launch Survey list on managed events to show only Offline Mobile
              surveys.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e706 ">On a managed event, the information icon next to Submit for Approval showed No
              checklist items, and users could submit a Draft managed event when workflow validation
              failed.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e709 ">Updated the Life Sciences Cloud mobile app to process workflow checklist and
              validation script results so the checklist appears and Submit for Approval is blocked when
              validations fail.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e706 ">Creating a managed event with a primary owner other than the creator failed when the
              event type didn’t have an active Colleague to Coordinator participant role mapping.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e709 ">Updated managed event creation to add the creator as a coordinator only when an active
              Colleague to Coordinator mapping exists for the event type.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e706 ">The participant response for new managed event attendees, speakers, and colleagues was
              set to Accepted even when Participant Invitation Response Default Status was configured with
              another value.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e709 ">Updated the Life Sciences Cloud mobile app to use the configured Participant
              Invitation Response Default Status.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e703 ">Medical Inquiry</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e706 ">The Response Contact Point Record ID field on an inquiry became editable when it was
              set as read-only on the page layout.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e709 ">Updated the inquiry page to respect the read-only setting for the Response Contact
              Point Record ID field on the page layout.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e703 ">Offline Support</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e706 ">Offline Lightning web component pages loaded slowly or stopped responding when
              processing large responses, such as attachments.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e709 ">Improved processing of large responses for offline Lightning web component pages,
              reducing the processing time for large attachment responses from about a minute to well
              under a second.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e703 ">Planner</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e706 ">The Delete Events action also deleted visits, general events, and time off territories
              owned by colleagues that appeared on the user’s calendar.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e709 ">Updated Delete Events to show and delete only records owned by the logged-in
              user.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e703 ">Platform</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e706 ">Long text formula field values on the Account Details page were truncated with an
              ellipsis after one line, at a length that varied by device screen size.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e709 ">Updated text fields on the Account Details page so long plain-text values wrap to up
              to two lines.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e706 ">Create forms showed an extra section with an empty, read-only field when a page layout
              section contained only a read-only name or auto-number field.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e709 ">Updated create forms to hide sections that contain only read-only name or auto-number
              fields.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e703 ">Tableau Next</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e706 ">Tableau Next Visualization components on account pages didn’t load because updated
              responses from Tableau Next couldn't be processed.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e709 ">Updated Tableau components to support the latest Tableau Next responses.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e703 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e706 ">Synchronization failed when field reps edited and submitted an unlocked visit with
              signed and disbursed samples.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e709 ">Updated visit save logic so that the disbursement account is set only on samples that
              aren’t yet disbursed.</td>

          </tr>
        </tbody>
      </table>

## Version 264.6.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e947">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e950">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e953">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d41025e947 ">Account Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e950 ">Field reps could save duplicate provider affiliations, which caused both the
              affiliation and its dependent Data Change Requests (DCRs) to fail during
              synchronization.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e953 ">The Life Sciences Cloud mobile checks effective dates to determine whether an
              affiliation is active and applies the same validation rules as the desktop site, blocking
              duplicate affiliations before saving.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e950 ">When a Best Time record failed validation, partial data was still saved and queued for
              sync.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e953 ">Updated the Best Time feature so that records with validation errors aren't saved or
              queued for synchronization.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e950 ">The Best Time editor tabs and legend on contact point addresses used different labels
              than the desktop site.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e953 ">Updated the Best Time editor tabs and legend in contact point addresses to match
              desktop labels.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e950 ">Clicking the Create button multiple times while offline submitted separate requests
              and created duplicate account records.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e953 ">The Create button is now disabled while an account is being saved, preventing
              duplicate records.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d41025e947 ">Activity Plan</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e950 ">On the Accounts tab of the Activity Plan details view, the Progress column appeared
              blank when an account had no attainment value.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e953 ">The Progress column now displays an empty progress bar when an account lacks
              attainment data, and sorting by Progress now uses attainment percentage.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e950 ">In the Activity Plan widget on the Account page, Current Pace displayed as Behind when
              prorated target was rounded down to 0, despite completed activities.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e953 ">The pace calculation now marks Current Pace as Ahead when the target is 0 and the
              field rep has completed activities.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e950 ">The information icon on the Activity Plan details Accounts tab didn't open the
              Activity Summary pop-up.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e953 ">The information icon now opens the Activities Summary pop-up, with an enlarged icon
              and tap area for easier selection.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e947 ">Agentforce</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e950 ">Resetting an Agentforce session caused the panel to become unresponsive with an "On my
              way" status, requiring field reps to restart the app.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e953 ">Improved Agentforce session management so panels connect reliably to selected agents,
              preserve past conversations, and display clear error messages if a session can't
              start.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e950 ">Closing and reopening an Agentforce chat panel while a response was loading caused
              replies to appear cut off and hid feedback controls.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e953 ">Completed responses now display in full with feedback controls when field reps reopen
              an active agent chat panel.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e947 ">Event Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e950 ">On the Life Sciences Cloud mobile app, the Cancel Event and Send Email actions
              appeared on synced draft events for users who weren't the event organizer.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e953 ">Organizer-restricted actions now appear only to designated event organizers on synced
              events.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e947 ">Key Account Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e950 ">Creating a plan objective from a brand plan failed to populate the required Plan
              field, preventing the record from saving and hiding the Strategic Imperative
              checkbox.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e953 ">Updated the app to populate the Plan field from the parent brand plan when field reps
              create a plan objective. Plan objectives now save successfully, and the Strategic Imperative
              checkbox appears as expected.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e947 ">Lists And Filters</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e950 ">On the Life Sciences Cloud mobile app for iPad, the All, HCP, and Non-HCP header
              counts showed 0 when field reps searched in map view on the Accounts tab.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e953 ">In map view on the Accounts tab, header counts now display the correct number of
              matching accounts found in search results.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e947 ">Assessments</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e950 ">Editing an assessment task from the Assessment Tasks related list caused the app to
              crash.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e953 ">Updated the Assessment Tasks related list on account record pages to prevent the app
              from closing unexpectedly when clicking Edit.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e947 ">Planner</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e950 ">The Calendar displayed times in a 12-hour format regardless of the user's Salesforce
              locale setting.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e953 ">The Calendar now displays time in 12-hour or 24-hour formats based on the user's
              Salesforce locale setting, matching the desktop site.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e947 ">Platform</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e950 ">On the Life Sciences Cloud mobile app for iPad, person accounts showed the standard
              account icon in lookup results, including standard, input, and filtered lookups. As a
              result, field reps couldn't distinguish person accounts from business accounts.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e953 ">Lookup results now display distinct icons for person accounts and business accounts
              across standard, input, and filtered lookups.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e947 ">Remote Engagement</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e950 ">Embedded videos in shared CLM slides appeared blank to remote participants during
              remote engagement visits, even though the video played normally on the host device.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e953 ">Updated screen sharing so that embedded videos in shared CLM slides are visible to
              remote participants.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d41025e947 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e950 ">Field reps couldn't submit visits containing Direct-to-Practitioner (DTP) products if
              no Territory Product Quantity Allocation was applied to their territory on the visit date,
              whereas the desktop site submitted the visit without error.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e953 ">Territory allocation checks are now skipped for DTP products that have no applicable
              territory allocation, while continuing to enforce limits when an allocation exists.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e950 ">The dependent picklists in the visit header appeared blank when editing a visit if the
              controlling field appeared above them on the page layout, clearing saved values upon
              saving.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e953 ">The Edit Visit page now loads all saved values before tracking field changes,
              preserving existing dependent picklist selections.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e950 ">The Record Type field on the Visit Engagement page was editable even when configured
              as read-only on the page layout.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e953 ">The Record Type field on the Visit Engagement page now correctly reflects its page
              layout's read-only configuration</td>

          </tr>
        </tbody>
      </table>

## Version 264.5.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e1193">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e1196">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e1199">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1193 ">Activity History</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1196 ">The Activity Timeline didn't display visits without a related provider visit.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1199 ">The Activity Timeline now displays all visits, regardless of whether a related
              provider visit exists.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e1193 ">Activity Plan</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1196 ">The Activity Plans account filter displayed two Progress columns when the list was
              sorted by Progress.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1199 ">Activity Plans and Weighted Activity Plans now display a single Progress column when
              sorted by Progress.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1196 ">In the enhanced Activity Plan, the View Details list displayed all activities instead
              of filtering by the selected product, causing a mismatch with the summary counts.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1199 ">The View Details list now displays only activities for the selected product.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1193 ">Intelligent Content</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1196 ">Double-clicking an HTML slide in the Presentation Player didn't zoom in or
              out.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1199 ">Double-clicking an HTML slide now zooms in and out as expected when the zoom setting
              is enabled.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1193 ">Medical Inquiry</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1196 ">After correcting validation errors and saving a medical inquiry, clicking Submit
              didn't submit the record, leaving it in Draft status.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1199 ">Submitting a medical inquiry now moves it to submitted status after users correct and
              save validation errors.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1193 ">Mobile Synchronization</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1196 ">The initial sync was canceled due to a 120-second timeout while fetching contact point
              address data.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1199 ">Increased the response timeout limit to 30 minutes to prevent initial sync from
              canceling during slow data transfers.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1193 ">Offline Support</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1196 ">When Enable Offline Apps was turned on, Lightning components filtering on multi-select
              picklists missed records with multiple values selected.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1199 ">Corrected offline filtering for multi-select picklists so all matching records appear
              as expected.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d41025e1193 ">Platform</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1196 ">During a manual sync, the Life Sciences Cloud mobile app intermittently crashed on
              iPad when checking access for a large number of stored records.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1199 ">Updated the sync request process so manual sync completes without crashing.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1196 ">Syncing record visibility repeatedly sent previously retrieved record IDs with every
              page request, which could cause accessible records to be removed from the device.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1199 ">Updated the sync process to evaluate removals locally only after all pages are
              received, preventing accessible records from being removed.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1196 ">The Account Details page loaded slowly on first launch, particularly on pages with
              multiple Dynamic Forms sections and relationship data.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1199 ">Optimized data retrieval to load related and calculated fields on demand, reducing
              initial page load times.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1193 ">Report Charts</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1196 ">The Reports tab opened only the Sales Chart screen and couldn't display Salesforce
              reports or folders even with Show Salesforce Reports enabled.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1199 ">When Show Salesforce Reports is enabled, the Reports tab now displays Salesforce
              report folders and reports as expected.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1193 ">Affiliations</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1196 ">The Affiliations Network View failed to display affiliations for accounts that had
              existing affiliations.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1199 ">The Network View now shows the account's affiliations as expected.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1193 ">Tableau Next </td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1196 ">Tableau Next dashboard filters failed to load and showed an error due to an outdated
              mobile SDK.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1199 ">Upgraded the Tableau Next mobile SDK so dashboard filters load without errors.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1193 ">Visit Agent</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1196 ">The Life Sciences Cloud mobile app sent the full text of dictated Visit Agent
              transcripts to internal telemetry logs.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1199 ">Transcript text is no longer included in telemetry logs.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e1193 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1196 ">Users with read-only access to a visit could open the visit editor through the Edit
              Visit custom action, leading to sync errors.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1199 ">The Edit Visit custom action now uses the standard edit permissions and alerts
              unauthorized users that they can't edit the record.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1196 ">In the Restriction mode, the content section on the visit screen applied targeting
              only to the primary account and ignored attendee accounts, sometimes hiding selected
              presentations.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1199 ">The content section on the visit screen now displays presentations targeted to the
              visit's account and retains any presentations already added to the visit.</td>

          </tr>
        </tbody>
      </table>

## Version 264.4.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e1414">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e1417">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e1420">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1414 ">Account Lists And Filters</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1417 ">Saving an account list filter with the Starts With operator generated an error because
              the operator isn't supported for account filters.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1420 ">Removed the unsupported Starts With operator from account list filters in the Life
              Sciences Cloud mobile app.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1414 ">Activity History</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1417 ">When the Email ID field was added to the Activity Timeline field set, it showed a
              record ID number rather than the email name.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1420 ">Updated the Activity Timeline to show the email name in the Email ID field.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1414 ">Consent Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1417 ">Adding an email from the Consent screen displayed an empty name value in the account's
              Email related list until synchronization was completed.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1420 ">Updated the Email related list to display the email name before
              synchronization.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1414 ">Event Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1417 ">The New button was missing from the Subject Assignments related list on managed
              events, preventing field reps from adding subject assignments.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1420 ">Added the New button to the Subject Assignments related list for managed
              events.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d41025e1414 ">Platform</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1417 ">Creating a healthcare provider specialty from a person account's related list failed
              to create the record or generate a data change request (DCR).</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1420 ">Updated healthcare provider specialties created from a person account to link directly
              to the underlying contact, ensuring the record and DCR are created as expected.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1417 ">Users encountered a blank screen when logging out of the Life Sciences Cloud mobile
              app, requiring them to force-close and relaunch the app to reach the login screen.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1420 ">Users are now redirected to the login screen immediately after logging out, without
              requiring to restart the app.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1417 ">Field reps with read and create access to Contact Point Email encountered read-only
              fields on the new-record form, resulting in blank record synchronization failures.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1420 ">Field reps with Create access can now edit fields on new records.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e1414 ">Surveys</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1417 ">Field reps could select more options than the configured limit on multiple-selection
              survey questions and submit the survey without a warning.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1420 ">Updated surveys to apply the configured selection limit on multiple-selection
              questions.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1417 ">Surveys that field reps completed in a presentation during a visit didn't appear on
              the visit's Surveys Completed tab after synchronization.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1420 ">The surveys completed in a presentation now appear on the corresponding visit's
              Surveys Completed tab.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e1414 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1417 ">Capturing signatures for multiple attendees by switching between them in the carousel
              only marked the first attendee as signed, causing parent visit submission errors.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1420 ">Updated the parent visit to refresh all attendee visits, ensuring signatures are
              properly recorded for all attendees.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1417 ">Visit conflict validation failed to identify a scheduling conflict when a new visit is
              scheduled immediately after an existing visit.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1420 ">Updated visit conflict validation to prevent new visits from being scheduled within
              the required conflict window.</td>

          </tr>
        </tbody>
      </table>

## Version 264.3.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e1574">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e1577">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e1580">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d41025e1574 ">Account Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1577 ">Resending an email originally sent from the desktop site through the Activity Timeline
              failed with an error when the email body wasn’t available on the device.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1580 ">Resending now reuses the valid email body stored in Salesforce when it isn’t available
              on the device. </td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1577 ">Network View omitted Influence Type, Affiliation Strength Type, and Source from the
              filter panel, even when they were included in the Provider Affiliation Product Filter field
              set.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1580 ">Network View now displays the related Provider Affiliation fields included in the
              Provider Affiliation Product Filter field set.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1577 ">Survey response titles in the Life Sciences Cloud mobile app omitted creator
              information. Although this details appears on the desktop site, it isn't included in the
              mobile titles, making individual records harder to identify.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1580 ">Survey Response titles now include creator information.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1577 ">When data change requests were enabled without configured managed fields, creating a
              provider affiliation from an account's related list generated an unnecessary data change
              request.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1580 ">Creating a provider affiliation no longer creates a DCR when managed fields aren't
              configured.The same check applies to other account-related records that support
              DCRs.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e1574 ">Activity Plan</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1577 ">The View Details list in Activity Plan By Product page showed the same activities for
              every product instead of activities tagged with the selected product, causing a mismatch
              with product-specific summary counts.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1580 ">The View Details list now shows only activities tagged with the selected product,
              matching the product-specific summary counts.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1577 ">Today's Target was missing from Activity Plans in the Life Sciences Cloud mobile app
              even though it appeared on the desktop site, which caused Current Pace to incorrectly show
              as 'Behind'.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1580 ">Activity Plans now displays the saved Today’s Target value.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1574 ">Email</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1577 ">Sent emails didn’t save the sender’s territory when the active territory couldn’t be
              determined, making territory-based reporting incomplete.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1580 ">Updated email creation to save the sender’s active territory for territory-based
              reporting.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e1574 ">Event Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1577 ">In multi-currency orgs with Field Events Monetary Caps configured, adding or editing
              an estimated expense allocation for an attendee whose account had a monetary cap caused
              synchronization to fail and blocked dependent changes.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1580 ">Estimated expense allocations now synchronize successfully while preserving the
              Managed Event record-type restrictions on adding allocations.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1577 ">When sending a presentation email from a managed event, the selected attendees list
              didn’t show the event’s attendees, and the recipient list showed all attendees instead of
              only those added to the event.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1580 ">Presentation emails now show only the attendees added to the managed event.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e1574 ">Insights</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1577 ">Field reps couldn't open the Create Medical Insight form using the New Insight option
              when viewing account details from Affiliations, the Hierarchy/Diagram view, or visit list
              cards.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1580 ">Field reps can now select New Insight from Affiliations, the Hierarchy/Diagram view,
              or visit list cards to open the Create Medical Insight form for the selected account or
              visit.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1577 ">The Create Medical Insight quick action didn’t appear on visits in managed-package
              orgs, although it appeared on the desktop site.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1580 ">The Create Medical Insight quick action now appears on visits in managed-package
              orgs.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1574 ">Intelligent Content</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1577 ">Entering a PIN on the Life Sciences Cloud mobile app security screen after an
              inactivity timeout locked Intelligent Content with a loading spinner during background
              synchronization, blocking access to downloaded visual aids.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1580 ">Already-downloaded presentations now remain visible and usable during background
              synchronization.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1574 ">Lists and Filters</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1577 ">Field reps could drag and drop accounts into a static Account List shared with
              read-only access.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1580 ">Field reps with read-only access can no longer drag and drop accounts into shared
              static account lists.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e1574 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1577 ">Field reps were unable to save follow-up visits using Schedule Next Visit component
              despite setting visit times within the account's My Best Time time ranges.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1580 ">Corrected My Best Time validation to read configured times correctly and check visit
              times consistently regardless of the device’s time zone.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1577 ">Viewing a presentation during a visit added products from the viewed pages even when
              those products weren’t available for the field rep’s territory.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1580 ">Viewing presentation pages automatically added associated products to the visit
              record, even if those products were unavailable to the field rep due to territory or account
              restrictions.</td>

          </tr>
        </tbody>
      </table>

## Version 264.2.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e1774">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e1777">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e1780">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1774 ">Account</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1777 ">When HCP activity rollup to HCOs was turned on and no affiliation roles were
              configured, the HCO's Activity Timeline didn't include activities from affiliated HCPs, and
              the Affiliations filter didn't appear.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1780 ">The HCO's Activity Timeline now shows activities from all affiliated HCPs, and the
              Affiliations filter appears. If affiliation roles are configured, only activities from HCPs
              with those roles appear.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1774 ">Event Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1777 ">The compliance banner didn't display on meetings and visits if any statement
              definition had an empty Display Order field.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1780 ">The compliance banner now appears even when a statement definition has an empty
              Display Order field.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1774 ">Insights</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1777 ">The Create Medical Insight quick action didn't appear on visit records, despite being
              available on the desktop site.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1780 ">Updated the Life Sciences Cloud mobile app to recognize the Create Medical Insight
              quick action so it now appears on visits.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d41025e1774 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1777 ">Modifying visitors in the Edit Visitors window on a synced visit failed with an error,
              and the delete action wasn't available for synced visitors.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1780 ">Field reps can now add, edit, and remove visitors from a visit, with action
              availability determined by the update and delete settings configured on the Visitors related
              list.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1777 ">Navigating between attendees during a group visit automatically saved the visit and
              displayed a notification on every selection, even when field reps modified no
              fields.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1780 ">The visit is now saved only when field reps change an attendee's details before
              switching to another attendee.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1777 ">The Recommended Actions section of the Visit Engagement window displayed presentation
              IDs instead of names for inactive or out-of-territory presentations, and selecting them
              opened a blank pane.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1780 ">Recommended Actions now shows only active, named presentations available on the device
              that fall within the presentation activation dates.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1777 ">The Leave Behinds tab was incorrectly available on visits for HCO accounts whose
              record type isn't allowed for samples and items. This issue occurred when the account's
              record type wasn't visible to the field rep, so the app couldn't check whether the
              restriction applied.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1780 ">Resolved account record types to ensure the Leave Behinds tab is accurately disabled
              for restricted account record types, regardless of explicit user visibility.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1777 ">Executing the Last Visit quick action from an account record caused Visit Detail
              sections to duplicate and related lists failed to load properly.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1780 ">Corrected the Last Visit quick action rendering so visit details display once without
              duplication and related lists populate as expected.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1777 ">The signed date appeared on the digital signature page when the page loaded instead of
              when the signer accepted the signature.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1780 ">Updated Signature Capture to record the exact timestamp when the signer accepts the
              signature, while preserving original timestamps provided using remote workflows.</td>

          </tr>
        </tbody>
      </table>

## Version 264.1.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e1907">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e1910">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e1913">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d41025e1907 ">Account Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1910 ">Suggested Customer cards on the Home screen and other provider cards showed an
              incorrect 12:00 AM timestamp on date-only fields.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1913 ">Updated provider cards to show only the date for date-only fields.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1910 ">Resending an email from the Activity Timeline failed with an error if the email was
              originally created on the desktop site.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1913 ">Field reps can now resend emails from the Activity Timeline regardless of where the
              email was created.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1910 ">Next Best Customer cards showed dashes instead of calculated account distances, and
              configuration updates didn't appear without restarting the app.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1913 ">Suggested Customer cards now display accurate account distances, and configuration
              updates apply immediately without requiring an app restart.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e1907 ">Account ListsAndFilters</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1910 ">Reopening a saved account filter for editing displayed a product's record ID instead
              of the product name.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1913 ">Corrected saved account filters so the product name now appears when field reps edit a
              saved filter.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1910 ">Creating an account filter with Contact Point Address criteria displayed internal API
              names in the column picker instead of user-friendly field labels</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1913 ">Corrected the column picker to display standard field labels for Contact Point Address
              objects.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1907 ">Activity Plan</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1910 ">In activity plans, the All Activities title on the Progress over time chart appeared
              in English regardless of the user's language. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1913 ">Updated Activity Plans and the Activity Timeline so all text now displays in the
              user's configured language.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e1907 ">Event Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1910 ">Some field labels and page section layouts in Managed Events weren't translated into
              the user's language.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1913 ">Updated Managed Events so field labels and page section layouts now display in the
              user's configured language.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1910 ">Viewing Account Utilization or Monetary Caps on an account's Additional Information
              tab triggered an access error, and the active sections omitted details shown on the
              web.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1913 ">Resolved the access error so Account Utilization and Monetary Caps load cleanly with
              data matching the web interface.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1907 ">Home Page</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1910 ">Some field labels and page section layouts on the Home screen weren't translated into
              the user's language.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1913 ">Updated the Home screen so field labels and page section layouts now display in the
              user's configured language.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1907 ">Inquiry</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1910 ">Some field labels and page section layouts in Inquiry weren't translated into the
              user's language.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1913 ">Updated Inquiry so field labels and page section layouts now display in the user's
              configured language.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1907 ">Offline Support</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1910 ">Components referencing the ID of a newly created record triggered errors and failed to
              load when working offline.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1913 ">Updated offline record handling so components referencing newly created record IDs
              load correctly.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1907 ">Platform</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1910 ">Editing an inquiry provided a None option on the required Type field and allowed
              saving without a valid selection.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1913 ">The Type field is now required when editing an inquiry, preventing saves without a
              selected value.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1907 ">TableauNext</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1910 ">Embedded dashboards failed to load because underlying analytics components didn't
              support current web APIs.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1913 ">Updated analytics support so embedded dashboards render and function as
              expected.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e1907 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1910 ">Some field labels and page section layouts in Visits weren't translated into the
              user's language.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1913 ">Updated Visits so field labels and page section layouts now display in the user's
              configured language.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1910 ">Notification alerts older than 7 days displayed timestamps in English and UTC
              regardless of user's configured language and time zone settings.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e1913 ">Notification timestamps older than 7 days now appear in the user's configured language
              and time zone.</td>

          </tr>
        </tbody>
      </table>

## Version 264.3.0(Sandbox)

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e2114">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e2117">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e2120">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e2114 ">Activity History</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">Selecting a survey record in the Activity Timeline opened the offline survey response
              page instead of the main survey response view.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">Selecting a survey record in the Activity Timeline now opens the standard survey
              response page.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">Setting the Activity Timeline filter to Mine failed to filter email activities,
              continuing to show emails sent by other users.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">The filter in the Activity Timeline now applies to email activities, showing only
              emails sent by the active user.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2114 ">Activity Plan</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">The search field and the Select button in the Accounts section overlapped, making
              controls difficult to use.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">Adjusted control spacing in the Accounts section so the search field and the Select
              button are clearly separated and easy to use.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2114 ">Enablement Coaching</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">Connecting an external keyboard caused a blank area to obscure the assessment screen
              and hide the Submit button.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">Assessment screens now render correctly with external keyboards connected, keeping the
              Submit button visible and accessible.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d41025e2114 ">Event Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">Active event subjects were excluded from search results if their start or end date was
              blank, even when the subject applied during the event dates.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">Subject search now includes active subjects whose date range overlaps the event,
              including subjects with open-ended start or end dates.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">Adding a colleague participant to a managed event failed with an error due to a
              reference to a deprecated field.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">Adding colleague participants to managed events now references active invitation quota
              fields, preventing errors.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">Required compliance statement warnings didn't appear when an event was missing a
              selected compliance statement.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">Required compliance statement warnings now appear whenever a required statement isn't
              selected for an event.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">Adding attendees to a managed event failed with an error stating that default
              participant role-to-type mappings weren't configured.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">Adding event attendees now correctly recognizes configured participant role-to-type
              mappings.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">Creating a visit from a managed event displayed inconsistent attendee selection
              columns across different views.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">TThe attendee selection window now displays consistent columns.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">When a managed event was in the Execute status, actions to add non-profiled or
              write-in attendees were missing from the Attendees tab.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">Actions to add non-profiled and write-in attendees now remain available on the
              Attendees tab when an event is in the Execute status.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e2114 ">General</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">The signature section header on the visit details tab displayed an internal component
              name instead of its localized label.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">The signature section header now displays its localized label instead of the internal
              component name.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">Empty page-layout sections appeared during Account Plan Objective creation instead of
              staying hidden until after saving the record.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">Empty page-layout sections remain hidden during record creation and appear only after
              saving the record.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2114 ">Intelligent Content</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">Standard content-tracking records were saved without a tracking type or content
              details, preventing standard interactions from being properly categorized.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">Content-tracking records now save with the correct tracking type and details so
              engagement data is recorded accurately.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2114 ">Inquiry</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">Offline validation rules referencing lookup fields compared record IDs against display
              names, incorrectly blocking valid user actions.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">Offline validation rules now evaluate stored lookup values correctly, preventing valid
              user actions from being blocked.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e2114 ">Inventory Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">The Return to Sender window allowed users to save records without completing required
              fields and hid custom fields added to field sets.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">The Return to Sender window now enforces required fields before saving and displays
              custom fields added to field sets.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">Entering an actual count of zero during an inventory count cleared the remaining batch
              quantity and marked the item inactive.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">Entering an actual count of zero now records remaining batch quantity as zero and
              keeps the batch item active.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2114 ">Notifications</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">App alert dismissal reasons appeared in inconsistent font sizes and longer reasons
              were cut off, so the full text wasn't visible.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">App alert dismissal reasons now display in a consistent font size and show full text
              descriptions.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d41025e2114 ">Synchronization Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">When Enhanced Sync was enabled, the visit engagement screen failed to show sample
              limit popovers for samples and direct-to-practitioner items.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">Sample limit popovers for samples and direct-to-practitioner items now appear
              consistently on the visit engagement screen when Enhanced Sync is enabled.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">Offline filters targeting specific record IDs failed to sync the specified records to
              the device.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">Offline filters targeting specific record IDs now process correctly so targeted
              records sync as expected.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">Enabling Enhanced Sync caused certain content to fail to load and display error
              prompts.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">Content now loads consistently without errors when Enhanced Sync is enabled.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d41025e2114 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">A participant couldn't be added to a visit due to a false conflict warning, despite
              having no conflicting visits.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">Each participant's visits are now checked individually, so those without conflicts can
              be added.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">Launching future-dated remote visits without samples or direct-to-practitioner items
              was incorrectly blocked by a validation check.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">Validation checks now allow future-dated remote visits to launch without requiring
              samples or direct-to-practitioner items.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2117 ">The In Progress and Completed survey status values on the Visit Surveys tab appeared
              in English regardless of language settings.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2120 ">All survey status values on the Visit Surveys tab now display in the user's configured
              language.</td>

          </tr>
        </tbody>
      </table>

## Version 264.2.0(Sandbox)

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e2396">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e2399">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e2402">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2396 ">Account Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">On the Account Compliance screen, some text didn't display in the user's
              language.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">The Account Compliance screen now displays text in the user's language.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2396 ">Account Summarization</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">On the Provider Summary component in Spanish, the generated date and time displayed in
              English and US format instead of the user's local language format.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">The Provider Summary generated date and time now display in the user's local language
              format.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e2396 ">Event Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">Managed Event records created on iPad didn't sync to the web, even though web records
              synced to iPad, so events created in the field weren't visible on the web.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">Managed Event records created on iPad now sync to the web, keeping events visible
              across devices.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">A disclaimer configured as a compliance statement for Managed Events didn't appear on
              the sign-in sheet e-signature page before attendees signed.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">Compliance statements configured as disclaimers now appear on the sign-in sheet before
              an attendee signs.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e2396 ">Enablement Coaching</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">On mobile, the Previous Evaluation Score didn't populate on a new Enablement Coaching
              record when Self-Evaluation and Acknowledgement were off, even though a matching prior
              evaluation existed and it worked on the web.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">The Previous Evaluation Score now populates from the matching prior evaluation on
              mobile, matching the web.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">Saving an Enablement Coaching record failed with an unclear system error when the
              linked assessment definition had a future start date.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">Records tied to an assessment definition that isn't yet effective are now handled
              successfully, avoiding the error.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2396 ">Intelligent Content</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">On the New Presentations window, a label overlapped a button and some text didn't
              display in the user's language.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">The Presentations layout is fixed, and the screen's text now displays in the user's
              language.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2396 ">Inquiry</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">On the Inquiry screen, some picklist values and section labels didn't display in the
              user's language.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">Picklist values and labels on the Inquiry screen now display in the user's
              language.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2396 ">Lists And Filters</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">In the Accounts list's Create New Filter window, the Add button appeared in English
              for Japanese users even though the rest of the screen was translated.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">Now, the Add button in the Create New Filter window is also translated into Japanese,
              in keeping with the rest of text on the screen.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d41025e2396 ">Mobile Sync</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">When file attachment support was newly enabled, attached files didn't download in the
              same sync as their links and appeared only after another sync.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">Attached files now download in the same sync as their links, with no extra sync
              needed.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">With enhanced sync, attached file content didn't download to the device, only the file
              details synced, so attachments couldn't be opened offline.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">Enhanced sync now downloads attached file content so attachments can be opened
              offline.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">With enhanced sync, the app occasionally crashed on iPad while a delta sync was
              running.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">Enhanced sync is now stable and prevents the intermittent crash during delta sync on
              iPad.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d41025e2396 ">Order Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">When adding products from a previous quote to a new quote, each product's quantity
              reset to 1 instead of carrying over.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">Product quantities from the previous quote now carry over accurately.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">The pricing waterfall display couldn't be scrolled, didn't show all pricing elements,
              and and would erroneously show a discount row even when that discount wasn't applied</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">The pricing waterfall display now scrolls correctly, shows all elements, and displays
              only the discounts that apply.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">Formula elements used in Order Pricing that applied the IsNotNull function didn't
              evaluate properly.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">The IsNotNull function now evaluates correctly.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">When a custom field was added to quote line items, the products were removed from the
              quote after saving.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">Products now stay on the quote when custom fields are added.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">When adding line items using Products from Last Order, more products were added than
              the confirmation message showed.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">Only the products indicated are now added to the quote.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">Pricing calculations sometimes failed to save because required information was
              missing, so results weren't recorded.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">Pricing now includes the required information when saving, so results are
              recorded.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">The Add Products screen took more than four seconds to load after field reps selected
              a price book when adding line items to a quote.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">The Add Products screen now loads immediately after a price book is selected.
              Previously, it took more than 4 seconds to load.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">In the mobile pricing waterfall, per-unit discount amounts showed incorrectly for some
              pricing configurations, and a custom Minimum Net Unit Price setting wasn't applied.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">The pricing waterfall now shows accurate per-unit discount amounts and applies a
              custom Minimum Net Unit Price setting.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2396 ">Ratings</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">For account ratings, the doughnut rating colors were based on how full the ring looked
              rather than the actual score, so they could differ from the web.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">Doughnut rating colors now reflect the actual score, matching the web.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e2396 ">Search Before Create</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">When selecting a record type for a Provider Affiliation record, all record types were
              listed instead of only the record type available to the field rep.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">The record type list now shows only the record types available to the field
              rep.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">When creating a specialty, field reps weren't prompted to choose a record type even
              when more than one was available.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">A record type picker now appears when creating a specialty, respecting record type
              visibility.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d41025e2396 ">Store Check</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">After the Store Check Execution Tasks Sharing job ran, sharing records weren't
              created, so field reps couldn't see visit data captured by another field rep.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">The Store Check Execution Tasks Sharing job now creates sharing records so visit data
              is visible to other authorized field reps.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">In translated orgs, photos added to a store check photo column were skipped and not
              captured.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">Store check photos are now captured correctly in translated orgs.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">In Store Check, once a value was selected for a picklist-type KPI, there was no way to
              clear it.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">Field reps can now clear a selected value for picklist-type KPIs during store
              check.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">After tapping Begin Visit, the Begin Store Check button was unresponsive for several
              seconds before field reps could continue.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">The Begin Store Check button now responds without delay after tapping the Begin Visit
              button.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2396 ">Surveys</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">After a completed survey was retaken and saved with new responses on iPad, reopening
              it still showed the original responses.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">Reopening a completed survey now shows the most recently saved responses.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2396 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2399 ">When a background sync finished while a visit was being edited, the app could create a
              duplicate visit instead of updating the existing one.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2402 ">An edit made after a background sync now updates the existing record instead of
              creating a duplicate.</td>

          </tr>
        </tbody>
      </table>

## Version 264.1.0(Sandbox)

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e2743">Feature</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e2746">Issue</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41025e2749">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d41025e2743 ">Event Management</td>

          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2746 ">When Simplified Participant Type and Role Selection was enabled, type and role picklist
            fields on managed event participant records were not properly filtered by the managed event
            type, displaying invalid options.</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2749 ">Type and role picklist fields on write-in, non-profiled, and participant edit forms are
            now correctly filtered by the managed event type when this org preference is active.</td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2746 ">Selecting an account to update managed event attendees caused an error. Additionally,
            managed events failed to sync to the desktop site and did not show the stage path.</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2749 ">Managed event attendee updates and event synchronization now work correctly on iPad.
            Field reps can update attendees and view events and stage paths on the desktop site.</td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2746 ">Opening the write-in attendee window from the sign-in sheet hid the Sign button,
            preventing field reps from capturing a signature for a write-in attendee.</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2749 ">The write-in attendee window now displays correctly when opened from the sign-in sheet,
            so the Sign button is visible and field reps can capture signatures. </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d41025e2743 ">Order Management</td>

          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2746 ">When an org had more than six pricebooks, the pricebook selection screen did not
            respond to swipe gestures, preventing field reps from scrolling to select a pricebook or add
            products.</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2749 ">The pricebook selection screen now responds to swipe gestures regardless of the number
            of pricebooks, so field reps can scroll through and select any available pricebook.</td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2746 ">Quote pricing was recalculated only when saving a quote, preventing reps from viewing
            updated totals, net unit prices, and pricing details as they modified quantities, added or
            removed products, or edited header discounts.</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2749 ">Instant pricing is now available on the iPad mobile app via an org preference. When
            enabled, totals, net unit prices, and pricing breakdowns recalculate in real time as reps
            edit quantities, products, or discounts, and pricing errors display immediately. When
            disabled, pricing continues to recalculate upon save. </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2743 ">Remote Engagement</td>

          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2746 ">During a remote engagement visit, product detailing information entered in the product
            detailing flow was not saved when reps reached the Add Signature step, causing product
            details to be omitted from the visit record.</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41025e2749 ">Product detailing information is now saved correctly through the add signature step of
            a remote engagement visit, so the details are retained. </td>

        </tr>
      </tbody>
    </table>