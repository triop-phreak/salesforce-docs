---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c44b52c42d9bffc77883fbec8c9288965b2932c58043f1a40ccb59d35f51ee3e
title: Patch Releases Summer `26
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_package_patch_releases_summer_26.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_package_patch_releases_summer_26.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36f99659f60d86a79e25c09c732ec581b657f9f5aed1062fa51b7d0c92567eb0
description: We release patches periodically. Check back here for information on each Summer `26 patch release for the Life Sciences Cloud for Customer Engagement package.
products:
  - Life Sciences
release: "264"
---
# Patch Releases Summer \`26

We release patches periodically. Check back here for information on each Summer \`26 patch release for the Life Sciences Cloud for Customer Engagement package.

## Summer '26 Release and Monthly Releases

To view the release notes for Summer '26, see [Life Sciences](https://help.salesforce.com/s/articleView?id=release-notes.rn_lifesciences.htm&release=262&type=5&language=en_US).

We released several Life Sciences features and changes on a monthly basis during Summer '26. To learn about them, see [Life Sciences Features Released by Month](https://help.salesforce.com/s/articleView?id=release-notes.rn_life_sciences_monthly.htm&release=262&type=5&language=en_US).

To view patch release notes for the Life Sciences Cloud mobile app, see [Patch Releases Summer \`26](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_mobile_patch_releases_summer_26.htm&release=264.0.0&type=5 "We release patches periodically. Check back here for information on each Summer `26 patch release for the Life Sciences Cloud mobile app.").

## Version 262.15.1.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35515e71">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35515e74">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35515e77">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d35515e71 ">Inventory Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e74 ">Selecting a discrepancy reason for a zero-stock inventory count triggered a false
              validation error, preventing field reps from submitting the assessment.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e77 ">Validation rules now allow successful submission of zero-quantity inventory counts so
              field reps can complete month-end reconciliation and report depleted stock.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e74 ">Field reps couldn't submit inventory counts for shared product lots if another rep had
              an unresolved over-disbursement on the same lot.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e77 ">The submission process now checks only for the active user’s disbursements, allowing
              field reps to submit inventory counts for shared product lots.</td>

          </tr>
        </tbody>
      </table>

## Version 262.15.0.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35515e131">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35515e134">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35515e137">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e131 ">Consent Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e134 ">Users without an authorized consent-management role could update participant consent
              records on events, such as marking invitations or attendance as paper-signed, leading to
              inaccurate regulated consent information.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e137 ">The consent upload process now verifies user authorization before processing updates,
              ensuring only authorized users can change participant consent statuses.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e131 ">General</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e134 ">Filter and sort inputs used when selecting object were not properly validated, which
              could allow a user to retrieve records beyond their permitted visibility.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e137 ">Filter and sort inputs are now validated, so users can retrieve only the records they
              are permitted to access.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d35515e131 ">Intelligent Content</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e134 ">Users without the required administrative permission could initiate email-fragment
              sharing across information beyond their normal access.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e137 ">Email fragment sharing now enforces the required permission, so only authorized users
              can start the process.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e134 ">The content stored in a presentation or email template could run in another
              authenticated user's browser when the content was opened in the web email template editor.
              This could expose information or allow unauthorized actions and content changes.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e137 ">The email template editor now handles records securely to prevent stored values from
              running unauthorized browser actions.</td>

          </tr>

          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e131 ">Key Account Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e134 ">Users without the required permissions could create assessment tasks and action plan
              items for account plans, potentially adding unauthorized or inaccurate planning
              information.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e137 ">Saving assessment tasks and action plan items now checks user permissions, so records
              are created only for users with the appropriate access.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d35515e131 ">Remote Engagement</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e134 ">During a remote engagement session, enabling the field rep's camera while sharing
              content resized the shared content and cropped part of it. This could prevent attendees from
              seeing the complete approved, safety, or regulatory content.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e137 ">The shared-content layout now stays intact when the rep turns their camera on or off
              during screen sharing, keeping the full content visible throughout the session.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e134 ">When a guest enabled their camera while a field rep was sharing content, the
              attendee's video took over the full screen and hid the shared content.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e137 ">The session layout is now corrected so that shared content remains in the main viewing
              area and the guest's camera appears in a smaller video tile without interrupting the
              presentation.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d35515e131 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e134 ">In a remote Twilio visit, requesting a signature for the parent visit after adding
              samples and DTP displayed a validation error.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e137 ">Signature validation is now corrected so that users can request a signature for the
              parent visit without an error.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e134 ">Completing a remote Twilio visit with products and an approved signature created
              disbursement and requested-sample records, but failed to deduct or update sample
              limits.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e137 ">Remote Twilio visits now create the sample limit transaction records and correctly
              deduct sample limits when a visit is submitted after a product signature is
              approved.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e134 ">Field reps could not open the switch account list in the visit engagement flow. It
              returned an internal server error and no accounts loaded, which prevented these reps from
              logging visits.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e137 ">Field reps can open switch account, view the accounts and healthcare providers aligned
              to their territories, and continue logging the visit.</td>

          </tr>
        </tbody>
      </table>

## Version 262.14.0.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

  
| Feature | Issue | Description |
| --- | --- | --- |
| Account Search | In Advanced Search, users were unable to locate accounts outside their assigned territory unless they had read access to the account records. | Advanced Search now correctly returns matching accounts regardless of territory or sharing permissions. |

## Version 262.13.0.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35515e330">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35515e333">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35515e336">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e330 ">Account Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e333 ">Data Change Requests couldn't be created or approved when profile-based creation was
              disabled, updates used system mode, or the user's country configurations differed from
              record types.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e336 ">Data Change Request processing now supports creation with the profile setting
              disabled, approval of updated records in system mode, and creation across mismatched country
              and record-type settings.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e330 ">Event Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e333 ">Field reps received an access-denied error when attempting to launch a group Visit
              from an approved Managed Event.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e336 ">The required group-Visit controller is now included in the Life Sciences core
              permission set, giving eligible field reps access to the launch group visit.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e330 ">General</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e333 ">Administrative setting labels in the mobile app, such as Metadata Cache and Object
              settings, were displayed in English regardless of the user's configured language.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e336 ">Headings, fields, filters, operators, actions, placeholders, and notifications on
              administration screens can now be translated.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d35515e330 ">Intelligent Content</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e333 ">Users couldn't move forward or backward within videos in multichannel presentations,
              even though the same videos worked correctly on an iPad.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e336 ">The presentation player now responds to the video progress control, so users can move
              forward or backward within videos.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e333 ">The Intelligent Content presentation player displayed the email action twice.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e336 ">The presentation player now displays the email action just once.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e333 ">Sending or canceling an email from a visit redirected users to an invalid URL.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e336 ">The email wizard now decodes the encoded return path before building the redirect URL,
              returning users to the Visit detail page.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e333 ">The Send Email consent flow prompted users to draw a signature even though signature
              capture was not supported, resulting in consent records that did not retain the
              signature.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e336 ">The consent flow no longer displays the unsupported signature option, preventing users
              from providing a signature that cannot be saved.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e333 ">Presentations created in Intelligent Content on an iPad did not appear in My
              Presentations on the Desktop site after synchronization.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e336 ">My Presentations on the desktop site now displays presentations created and
              synchronized from the mobile app.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e333 ">The email batch process continued retrying failed emails beyond the configured limit
              and sent emails through the substitute-address workflow even when records were no longer
              marked to be sent.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e336 ">Failed emails are now excluded from further retry and send attempts once they reach
              the configured retry limit.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e330 ">Inventory Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e333 ">The Description field on the Create Product Request and View Product Request Create
              pages used different labels.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e336 ">The Product Request pages now use the same label for the Description field.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d35515e330 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e333 ">Users could clear a required number field while editing a visit and save the record
              without receiving a required-field error.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e336 ">Required number fields are now validated when users edit a visit, preventing them from
              saving until they enter a value. </td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e333 ">Submitting an edited visit deleted assessment tasks created outside the visit
              workspace because those tasks were omitted from the visit submission data.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e336 ">Visit submission now preserves Assessment Tasks created outside the visit workspace
              while continuing to process task changes made within the visit workflow.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e333 ">The Visit Engagement page loaded slowly and inconsistently when opened for the first
              time due to delays in retrieving label resources.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e336 ">Label resources now load more efficiently, reducing initial loading delays on the
              Visit Engagement page.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d35515e330 ">Remote Engagement</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e333 ">During a remote engagement, a consent signature prompt briefly appeared at the top of
              the page or remained displayed after the request was canceled.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e336 ">Consent signature prompts now open and close within the consent panel without
              appearing elsewhere on the remote engagement page.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e333 ">During a remote engagement, hosts lost access to the presentation controls after
              turning on their camera.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e336 ">Presentation controls now remain visible and available while the host's camera is
              turned on.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e333 ">During a remote engagement, a participant's camera feed could disappear when the host
              turned on their camera, and the host lost access to camera visibility controls.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e336 ">Participant camera feeds now remain visible when the host turns on their camera, and
              hosts maintain access to the camera-feed visibility control.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e333 ">During remote engagements, participant video disappeared after the host enabled their
              camera, presentation menu buttons stopped responding, and the right navigation arrow
              disappeared upon resizing the window.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e336 ">Participant video now remains visible, presentation menu controls stay responsive when
              the host's camera is on, and slide navigation arrows remain available at supported window
              sizes.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e333 ">When a host requested a signature while sharing a presentation, participants could see
              the host's signature request form or action menu.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e336 ">Signature request forms and related host controls are no longer visible to
              participants when a presentation is shared.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e333 ">When on-device HCP consent was enabled, a consent signature request sent to a mobile
              participant expired immediately and hosts received an error notification with no
              explanation.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e336 ">Mobile participants can now complete consent signature requests when on-device HCP
              consent is enabled, and hosts receive a clear notification if an error occurs.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e333 ">After a host rejected a signature and requested another, the Approve option appeared
              too soon and opened an empty signature window.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e336 ">Signature updates now apply only to the current request, so a rejected request cannot
              change the status of a signature request.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e333 ">Remote engagement failed to start because the conference launcher could not access the
              call identifier required by the host component.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e336 ">The host component's call identifier is now accessible to the conference launcher,
              allowing the remote engagement to start.</td>

          </tr>
        </tbody>
      </table>

## Version 262.12.0.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35515e583">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35515e586">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35515e589">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d35515e583 ">Account Search</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e586 ">Record type-specific picklist values were not enforced on ContactPointAddress fields
              during SBC Account creation, allowing restricted picklist options to appear on the Account
              Creation screen.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e589 ">Updated the account creation flow to enforce record type-specific picklist
              restrictions so users only see and select valid picklist values.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e586 ">Labels on the Account Additional Information tab and account registration menu
              appeared in English regardless of localized settings.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e589 ">Added full localization support to Account Additional Information tab and account
              registration menu labels.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e583 ">Activity Timeline</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e586 ">Changes to Activity Timeline Visibility Settings (in the Admin Console) for the Visit
              object were not saved when selecting a field set.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e589 ">Fixed configuration persistence logic in the Admin Console to properly save Activity
              Timeline field set settings for the Visit object.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d35515e583 ">Event Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e586 ">Updating event participant records triggered unnecessary quota recalculation queries
              even when quota-related fields were unchanged, degrading system performance. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e589 ">Added field-change guards so quota recalculations run only when relevant fields, such
              as Response Status or Attributed To, are updated.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e586 ">Saving a large number of attendees on a Managed Event experienced delays due to small
              transaction chunk sizes.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e589 ">Increased the batch processing chunk size for attendee updates on Managed Events,
              significantly reducing save times while remaining within platform governor limits.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e586 ">Pagination requests in the Update Attendees screen transferred redundant record ID
              data, slowing screen performance.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e589 ">Optimized pagination request payloads in the Update Attendees window by removing
              redundant record references, improving screen responsiveness.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e586 ">Selecting accounts in the Update Attendees window caused the web UI to freeze
              temporarily in territories with large account datasets.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e589 ">Improved front-end component performance in the Update Attendees window to ensure
              instant checkbox selection without UI responsiveness issues.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e586 ">The Estimated Expense Allocation screen filtered available participants using actual
              expense rules rather than estimated expense configurations.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e589 ">Updated participant filtering logic in the Estimated Expense Allocation screen to
              correctly apply estimated expense configuration rules.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e583 ">General</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e586 ">Navigating to Account Team Member records from the related list caused a JavaScript
              error when handling toast notifications that were missing expected parameters. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e589 ">Added null guards and parameter validation to toast notification handlers in generic
              related lists to ensure smooth navigation.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e583 ">Home Page</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e586 ">On desktop site, the Up Next (Upcoming Agenda) home page component incorrectly listed
              completed visits alongside planned visits.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e589 ">Updated component filtering to exclude completed visits, ensuring only planned
              upcoming visits appear across desktop and mobile platforms.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d35515e583 ">Intelligent Content</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e586 ">Unsupported PDF presentations appeared as selectable options in the New Custom
              Presentation creation window.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e589 ">Updated the custom presentation creation window to filter out PDF presentations,
              ensuring only supported presentation formats are displayed.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e586 ">Certain email UI elements, including help links, picklist values, status values, and
              call-to-action buttons, were displayed in English regardless of localized language settings. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e589 ">Updated UI labels, status values, and action buttons across email features to
              appropriately support multi-language localization.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e586 ">Filter labels and UI elements on the Intelligent Content Filter screen were displayed
              in English regardless of language settings. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e589 ">Localized all UI text and filter labels on the Intelligent Content Filter screen to
              align with the user's selected language.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e583 ">License Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e586 ">The "Modify Formulas on Business License Object" log label in License Management was
              hardcoded in English.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e589 ">Added localization support for log labels in License Management to align with the
              user's language settings.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e583 ">Lists and Filters</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e586 ">Saving a newly created, empty Account Filter failed with a ListException error when
              adding the initial field via "Select Fields to Display." </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e589 ">Resolved field creation handling logic for empty filters so initial field additions
              save successfully.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d35515e583 ">Remote Engagement</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e586 ">A malformed participant identity in a video consultation room could cause participant
              connection failures for health care providers and field representatives.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e589 ">Added server-side validation and error handling for participant identities during
              video room connections to ensure stable, reliable consultation sessions.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e586 ">The Consent Details window displayed Contact Point names instead of Engagement Channel
              Type names.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e589 ">Updated the Consent Details window to display Engagement Channel Type names, providing
              clear visibility into communication channels associated with consent records.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e586 ">Rescheduling a virtual visit sent reschedule email notifications containing incorrect
              meeting IDs to attendees, impacting participant joining and attendance tracking.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e589 ">Updated reschedule email notification logic to send each attendee their unique and
              correct meeting ID.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e583 ">Sales Data</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e586 ">Scrolling the Measure Total Summary table on the Sales chart component caused a null
              pointer error and disrupted chart rendering.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e589 ">Fixed scroll event handling in the Measure summary table to prevent null object errors
              and maintain continuous chart visibility.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e583 ">Sample Limits</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e586 ">Assigning templates to products failed with an Apex heap size limit error in orgs with
              large product catalogs. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e589 ">Optimized the product hierarchy query and rendering logic to stay within governor
              limits, allowing successful template assignments regardless of product catalog size.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e583 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e586 ">Creating a visit with specific products failed with a SOQL governor limit error when
              sample limit validation was enabled in Admin Console.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e589 ">Optimized sample limits validation queries during visit creation to eliminate governor
              limit errors and ensure smooth visit creation.</td>

          </tr>
        </tbody>
      </table>

## Version 262.10.0.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35515e850">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35515e853">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35515e856">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d35515e850 ">Data Change Requests</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e853 ">When creating accounts with associated addresses, affiliations, or specialties, child
              Data Change Requests (DCRs) were generated without linking to their parent DCR, breaking
              parent-child DCR relationships.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e856 ">Resolved a mapping failure during record creation to ensure parent DCR IDs are
              propagated to all child DCRs across both Desktop site and Life Sciences Cloud Mobile
              app.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e853 ">Data Change Requests (DCR) for Healthcare Provider Specialty records failed to trigger
              when specific managed fields were updated, despite deploying recommended package updates. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e856 ">Resolved the nested trigger conflict where the DCR validity state was incorrectly
              shared across objects. Scoped the validity state evaluation per SObjectType to prevent
              cross-trigger interference and ensure DCRs trigger as expected.</td>

          </tr>
        </tbody>
      </table>

## Version 262.9.0.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35515e910">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35515e913">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35515e916">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e910 ">Activity Timeline</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e913 ">Visits weren’t appearing on the Activity Timeline tab of Account records, preventing
              users from seeing full account engagement history.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e916 ">Corrected the activity query and filtering logic for Account Activity Timelines. All
              visit activities now properly render in the timeline display.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d35515e910 ">Event Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e913 ">When adding actual or estimated expenses to a managed event, the Expense Type dropdown
              incorrectly showed options meant only for visits.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e916 ">Updated the filtering logic for Managed Event expense types so that only options
              designated for Managed Event are shown.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e913 ">Users were unable to allocate Managed Event expenses to write-in or non-profiled
              attendees because those attendee types were missing from the Allocate Expense window. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e916 ">Non-profiled and write-in attendees are now correctly shown in the Allocate Expense
              window based on event settings.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e913 ">Updating the Invitation-Sent status for an event organizer failed when attendees were
              present on the event.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e916 ">Fixed the database query responsible for generating territory sharing records,
              allowing organizer invitation statuses to be updated when attendees are attached.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e913 ">The MonetaryCapsRecalculationJob batch job failed due to Apex CPU time limit timeouts
              caused by redundant sorting of incoming records.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e916 ">Removed the background sorting step, optimizing CPU performance, and allowing the
              batch calculations to finish without timing out.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d35515e910 ">General</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e913 ">Date and time fields appeared in an incorrect format within the LSCGenericRelatedList
              Aura component.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e916 ">Corrected the custom implementation to ensure the date and time appear accurately
              across the LSCGenericRelatedList component.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e913 ">Access Check Failed error pop-ups appeared repeatedly when accessing or managing
              configurations on the Trigger Handlers page in the Admin Console.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e916 ">Added the missing orderByField and sortingOrder attribute declarations to the
              component and updated access-check handling. This change prevents internal server errors
              (GACKs) and allows admins to sort and manage trigger handlers.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e910 ">Guest Users</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e913 ">Guest users were unable to complete self-registration on Experience Cloud sites
              sandboxes due to system permission errors when accessing restricted object types.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e916 ">Updated the underlying package classes to resolve references to restricted objects
              dynamically. This change prevents class-load failures during unauthenticated sessions and
              restores guest self-registration functionality.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d35515e910 ">Intelligent Content</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e913 ">Text elements in the Intelligent Content admin console and presentation views didn’t
              support language translations.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e916 ">Replaced all hardcoded text strings with custom labels to support localization,
              translation, and consistent UI messaging across all Intelligent Content workflows.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e913 ">When Drawing mode was enabled during a presentation, the Menu Player trigger icon
              disappeared from the page, preventing users from reopening the navigation menu.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e916 ">Updated the presentation player layout so the Menu Player trigger icon remains visible
              and functional when Drawing mode is active.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e913 ">Hyperlinks embedded within PDFs weren’t clickable in Intelligent Content. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e916 ">All embedded links in Intelligent Content are now fully interactive and
              clickable.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e910 ">Sample Limits</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e913 ">When running batch jobs to assign multiple cloned templates for the same product to an
              account, the existing Product and Service Lifecycle (PSL) records were incorrectly updated
              instead of creating records.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e916 ">Updated the batch assignment processing logic to make sure that assigning multiple
              cloned templates for the same product generates new PSL records as intended, preventing
              existing records from being overwritten.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e910 ">Visit Engagement </td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e913 ">The General section header in Pre-Provider Visit Notes was missing from the Visit
              Engagement window on the desktop site, despite appearing correctly in the mobile
              app.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e916 ">Updated the desktop Visit Engagement component to make sure that General header and
              its translations render correctly on the desktop site.</td>

          </tr>
        </tbody>
      </table>

## Version 262.8.0.0

This patch contains fixes to ensure that the Life Sciences Cloud for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35515e1089">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35515e1092">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35515e1095">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d35515e1089 ">Guest Users</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e1092 ">Unauthenticated users were able to bypass access checks and exfiltrate person account
              data, including Personally Identifiable Information (PII).</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e1095 ">Enforced strict authentication and object-level access checks within the performAction
              method. Unauthenticated requests are now rejected across all execution paths, preventing
              unauthorized data access while preserving standard functionality for valid users.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e1092 ">Unauthenticated guest users were able to access restricted ContentDocument
              files.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35515e1095 ">Updated the underlying presentation controller to enforce user access permissions,
              blocking unauthorized access to private documents</td>

          </tr>
        </tbody>
      </table>

## Version 262.7.0.0

This patch contains fixes to ensure that the Life Sciences Cloud for Customer Engagement features work correctly.

  
| Feature | Issue | Description |
| --- | --- | --- |
| Guest Users | Unauthenticated guest users were unable to self-register on Experience Cloud sites in sandboxes due to system permission errors when attempting to create person accounts. | Updated the underlying package classes to handle data types dynamically rather than relying on restricted system objects. This change removes permission barriers during class compilation and restores guest self-registration. |

## Version 262.4.0.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

  
| Feature | Issue | Description |
| --- | --- | --- |
| Package Updates | Automated package updates failed if quote preferences were turned off. | We removed dependencies on quotes so package updates install smoothly. |

## Version 262.3.0.0

This patch contains fixes to ensure that the Life Sciences Cloud for Customer Engagement features work correctly.

  
| Feature | Issue | Description |
| --- | --- | --- |
| Package Updates | Automated package updates failed to install due to compilation failures when accessing picklist fields. | We updated how picklist field values are retrieved to ensure package updates install smoothly. As a temporary measure, record type filtering is removed for all account-related objects. |