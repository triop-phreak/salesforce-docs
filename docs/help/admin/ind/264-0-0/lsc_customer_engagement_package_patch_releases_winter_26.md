---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 266e6899e32fafedfea793cb5494bff76996b76536e099c4f0a314ba02425ce3
title: Patch Releases Winter `26
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_package_patch_releases_winter_26.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_package_patch_releases_winter_26.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73075d8faf8351e37df87c88ea6050e5057c8d6c8ee0ace6687caa85c5a138dc
description: We release patches periodically. Check back here for information on each Winter `26 patch release for the Life Sciences Cloud for Customer Engagement package.
products:
  - Life Sciences
release: "264"
---
# Patch Releases Winter \`26

We release patches periodically. Check back here for information on each Winter \`26 patch release for the Life Sciences Cloud for Customer Engagement package.

## Version 258.15.0.0

This patch contains fixes to ensure that the Life Sciences Cloud for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225704e46">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225704e49">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225704e52">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d225704e46 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e49 ">When a Direct to Practitioner sample quantity exceeds the Max per Visit quantity, the
              validation was not triggered when Document ID is captured.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e52 ">A validation error or warning message is correctly displayed whenever the Direct to
              Practitioner sample quantity exceeds the defined Max per Visit limit.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e49 ">Picklists were showing values that are not available for the selected Record
              Type.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e52 ">Picklists now correctly display only the values assigned to the Record Type.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e49 ">Provider Visit Product Discussion records weren't created when saving or submitting a
              visit if different discussions are configured by record type.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e52 ">Provider Visit Product Discussion records are now created as expected.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d225704e46 ">Account Search</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e49 ">In the SBC Create Account flow, newly created Provider Affiliation records didn't have
              the IsActive flag set to true.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e52 ">The IsActive flag is now automatically set to true for Provider Affiliation records
              created during the flow.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e49 ">In the Account Picker component, a query limit error occurred when attempting to fetch
              only accounts associated with an HCP.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e52 ">The query logic has been optimized to prevent limit errors when fetching associated
              accounts.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e49 ">An error occurred when a boolean field was configured as a Provider Account Territory
              Info searchable field in the Account Search Preference settings.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e52 ">Account search preferences now correctly handle all data types, allowing boolean
              fields to be used as searchable fields without error.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e46 ">Object Metadata Cache Configuration</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e49 ">The validation status of the Object Metadata Cache Configuration records isn’t
              accurately shown.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e52 ">The validation status is now correctly reflecting.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d225704e46 ">Calendar</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e49 ">Available visits weren't shown in Calendar even when filters are set to show all
              visits.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e52 ">The display logic is corrected to ensure that all available visits are now properly
              shown according to the applied filter settings.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e49 ">An unknown error occurs when previewing a newly created visit in Calendar.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e52 ">Visit previews now load as expected after creation.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e46 ">Ratings</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e49 ">PrvdAccountUserGroupInfo entity were not visible in the Ratings layout.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e52 ">The Ratings layout now correctly shows all the PrvdAccountUserGroupInfo
              fields.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d225704e46 ">Sample Limits</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e49 ">Users encountered an error (gack) when trying to view or save sample limit templates
              in the Admin Console.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e52 ">Fixed the issue that caused users to see an error (gack).</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e49 ">The NewAccountSampleLimitInitHandler and NewAccountSampleLimitInitHandlerforHCO
              trigger handlers created Apex jobs of type Batch, exceeding the limit for the maximum number
              of batch Apex jobs in the Apex flex queue.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e52 ">To avoid hitting Apex limits, the NewAccountSampleLimitInitHandler and
              NewAccountSampleLimitInitHandlerforHCO trigger handlers now create Apex jobs of type
              Queueable.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e46 ">My Team</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e49 ">All Day events were incorrectly displayed on the previous day's calendar due to a time
              zone or date conversion error during the creation process.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e52 ">All Day events are correctly shown for the intended date.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e46 ">Affiliations</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e49 ">An error occurred when inserting a provider affiliation record from MuleSoft because
              the system found multiple Provider Affiliation records with the same Source System
              Identifier. This was caused by a trigger handler incorrectly cloning the identifier onto the
              automatically generated reverse affiliation record.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e52 ">Updated the trigger handler logic to stop cloning the Source System Identifier to the
              reverse affiliation record, ensuring uniqueness for the external ID field.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e46 ">Inventory Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e49 ">Users couldn’t submit inventory count assessments for samples that were disbursed for
              visits which were still in planned state, but for which signatures were already
              captured.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e52 ">Users can now submit inventory count assessments for samples disbursed for planned
              visits, but with warnings or error messages that indicate the specific record or records
              that need an update.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e46 ">Time Off Territory</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e49 ">The Admin Console displayed a "cannot dereference a null object" error on the Time Off
              Territory settings page when any default time slot interval is saved with blank
              values.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e52 ">Resolved the error by adding validations to handle empty or missing time slot interval
              values. </td>

          </tr>
        </tbody>
      </table>

## Version 258.13.0.0

This patch contains fixes to ensure that the Life Sciences Cloud for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225704e261">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225704e264">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225704e267">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d225704e261 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e264 ">When a default channel was set, the Channel field could be empty causing an error that
              the visit is already signed and locked when trying to submit the visit.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e267 ">If a default channel is set, the Channel field now retains that setting.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e264 ">Even if a sample limit template wasn't assigned to a product, limit validation would
              still be performed, resulting in an error. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e267 ">Sample limits are no longer checked if a sample limit template isn't assigned to a
              product.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e264 ">It was possible to submit a Visit with a child visit that contained a restricted
              product.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e267 ">Attempting to submit a Visit that has a child visit with a restricted product displays
              an error.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e264 ">In certain circumstances it was possible for a Reaction Type Value to be changed from
              blank to Positive automatically, preventing the visit from being saved.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e267 ">A blank Reaction Type Value is no longer changed by the app automatically.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e264 ">A rep could delete an attendee using a quick action after the visit was signed. Also,
              there was no warning this happened.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e267 ">Deleting an attendee after a visit is signed now displays a message that the record is
              signed and locked.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e264 ">Searching for accounts was too slow.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e267 ">Searching for accounts is now significantly faster. However, as a result of a logic
              change to improve performance, account search now returns accounts that match the Account
              name and not the Written and Phonetic name.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d225704e261 ">Home Page</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e264 ">In the Up Next agenda on the home page, the event date didn’t match the event’s start
              and end times when the user's timezone changed, and the same date sometimes appeared in
              multiple sections. On desktop, multi-day events weren’t split into multiple events in the
              agenda.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e267 ">Event dates now match the corresponding start and end times, duplicate date sections
              are removed, and multi-day events are split into multiple entries. Additionally, the event
              time format no longer includes seconds.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e264 ">In the Up Next agenda, Time Off Territory events show the record name instead of the
              type of event.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e267 ">Time Off Territory events now show the type of event, for example, Personal Absence or
              Training.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e264 ">In the Up Next component on the home page, all day general events didn’t appear on the
              correct date.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e267 ">All day general events now show up on the correct date in the Up Next agenda on the
              home page.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e261 ">Calendar</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e264 ">The Visit preview fails to load and returns an unexpected error even when attendee
              records are correctly associated with the visit.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e267 ">Fixed the underlying logic to show the preview for valid visit records.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d225704e261 ">Medical Inquiry</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e264 ">When the MultiEntityCreateOverride component was configured for the New button on the
              Inquiry object and users tried to create a new inquiry, an error occurred.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e267 ">Users can now create a new inquiry when the MultiEntityCreateOverride component is
              configured.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e264 ">Searching for response delivery preferences took longer than expected and required
              multiple clicks. On clicking the Contact Point Address, Contact Point Email, and Contact
              Point Phone column headers, the results couldn’t be sorted.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e267 ">After the fix, the search and the sort functionalities are working as
              expected.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e261 ">Email</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e264 ">Email consent checks didn't check the EffectiveFromDate and EffectiveToDate fields on
              Communication Subscription Consent records, meaning that emails could be sent to people
              whose consent had expired or hadn't yet started.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e267 ">Now emails are sent only when valid consent is present, respecting the Effective From
              Date and Effective To Date on Communication Subscription Consent records.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e261 ">Inventory Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e264 ">The creation of inventory operation records would fail if the related User Additional
              Info record didn’t have a product return address.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e267 ">Now inventory operation records can be created irrespective of whether the product
              return address field is populated or not.</td>

          </tr>
        </tbody>
      </table>

## Version 258.12.0.0

This patch contains fixes to ensure that the Life Sciences Cloud for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225704e446">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225704e449">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225704e452">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d225704e446 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">The Visit page didn't load for Life Sciences Field Medical users.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">The Visit page now loads correctly for Life Sciences Field Medical users.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">A Product Item without a Production Batch ID wouldn't display in Samples.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">Product Items with Production Batch IDs are now displayed correctly in
              Samples.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">Setting a Document ID on a Visit would cause the Place ID and Shipping Address to
              display incorrectly and submitting the Visit would fail with the message "We couldn't
              perform the action because this visit is signed and locked."</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">You can now submit a Visit with a Document ID and the Place ID and Shipping Address
              display correctly.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">
              <p>When the "Show recent details and product selector" setting is enabled, some products
                that were displayed in the Product Details sidebar for mobile wouldn't be displayed in the
                web app.</p>
              <p style="margin-bottom:0;">Also, recent products that were displayed in the sidebar weren't displayed in the Product
                Selector in Visit.</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">Products are correctly displayed in the Product Details sidebar and in Product
              Selector for Visit in the web app.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">The Place ID on the Visit would change to a different ID after submission.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">The Place ID displays correctly after the Visit is submitted.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">A Visit could be saved without a shipping address if the account was changed.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">A Visit can no longer be saved without a shipping address.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d225704e446 ">Inventory Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">On the Sample Inventory Management dashboard, users were unable to submit inventory
              count assessments due to high volume of Inventory Operation records.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">The issue has been fixed and users can now submit inventory count assessments even
              when the volume of Inventory Operation records is high.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">On the Sample Inventory Management dashboard, in the Inventory Operations section,
              when users would try to create product requests, the product types displayed would be the
              API names of the product specification types, instead of the labels.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">After the fix, when users try to create product requests, the product types displayed
              are the labels of the product specification types.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e446 ">General</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">The Life Sciences Commercial Lightning App didn’t have an icon in the App
              Launcher.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">The Life Sciences Commercial Lightning App now has the same icon as the Life Sciences
              Cloud Mobile app.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d225704e446 ">Email</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">Users saw an unhelpful error when the RSVP email address isn’t enabled on the Life
              Sciences for Customer Engagement Setup page.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">Users now see a helpful error informing them that the email RSVP email address isn’t
              set up yet.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">Issues occurred when sending emails via the LifeScienceApi global Apex class. For
              example, attachments weren’t included in emails, and some emails that were marked as
              canceled were still sent.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">Emails that are sent via the LifeScienceApi global Apex class are now sent
              correctly.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e446 ">Activity Timeline</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">Clicking Resend Email on the activity timeline incorrectly displayed an error and an
              incorrect label is shown for the associated action.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">Fixed the logic to correctly process attachment IDs during the resend action, allowing
              the email to be resent without an error. The timeline entry now displays the correct
              label.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d225704e446 ">Mobile App Setup</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">
              <p>The object metadata cache configuration validation incorrectly requires a profile when
                the Type field is set to Data or Configuration.</p>
              <p style="margin-bottom:0;">Additionally, an incorrect validation error is shown requiring an Sobject even when it is
                selected.</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">Fixed the validation logic to show relevant errors.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">The View Assignments action didn’t show the assigned profiles for records on the UI
              Settings page in the mobile app setup. Additionally, the label of the custom UI component
              wasn’t populated when a user edits the record.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">The profile assignments are now shown when a user clicks the View Assignments action.
              The custom UI component label is populated in the edit view.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">When a profile was assigned to an Object Metadata Cache configuration record in the
              list view, the record was incorrectly being deactivated.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">Fixed the underlying issue to ensure that the object metadata cache configurations
              remain active when profiles are assigned from the list view.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">When metadata cache is generated after the Community User profile is assigned to all
              object metadata cache configuration records, the LifeSciMobileMetadataRecord persists
              indefinitely in the Validating status.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">The status of the LifeSciMobileMetadataRecord is now correctly updated to Inactive,
              resolving the indefinite Validating status issue.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e446 ">Product Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">The LSCAdditionalProductDetails custom field on the Life Science Marketable Product
              object was not visible in the complete Product Hierarchy view.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">The issue has been fixed and the LSCAdditionalProductDetails custom field on the Life
              Science Marketable Product object is now visible in both the complete and partial Product
              Hierarchy views.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e446 ">Activity Plan</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">The Calculate Provider Activity Goal Measures batch job couldn’t be run more than
              once.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">Users can now run the Calculate Provider Activity Goal Measures batch job multiple
              times.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d225704e446 ">Inventory Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">On the Sample Inventory Management dashboard, users were unable to submit inventory
              count assessments due to high volume of Inventory Operation records.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">The issue has been fixed and users can now submit inventory count assessments even
              when the volume of Inventory Operation records is high.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">On the Sample Inventory Management dashboard, in the Inventory Operations section,
              when users would try to create product requests, the product types displayed would be the
              API names of the product specification types, instead of the labels.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">After the fix, when users try to create product requests, the product types displayed
              are the labels of the product specification types.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e446 ">Account Address</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">The Accounts list view fails to load when the Contact Point Address formula in Address
              Setup contains special characters.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">The Accounts list view now loads correctly, displaying accounts and their addresses,
              even when the Contact Point Address formula in setup contains special characters.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e446 ">Medical Inquiry</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">After a user submits an inquiry record in the mobile and the app syncs, the status of
              the record incorrectly changes to “Signed”.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">The issue is fixed and now the status of a submitted inquiry record doesn’t change
              after a sync.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d225704e446 ">Calendar</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">An unexpected error is shown when the user clicks Cancel on the Delete Events
              window.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">Removed the incorrect validation check that was preventing the window from closing.
              The Delete Events dialog now closes correctly without an error.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e449 ">The Delete Events window prevents users from selecting and deleting multiple event
              types simultaneously, restricting the selection to only one type at a time.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e452 ">Modified the underlying logic to correctly support multi-selection of event types.
              Users can now select and delete multiple event types in a single operation.</td>

          </tr>
        </tbody>
      </table>

## Version 258.11.0.0

This patch contains fixes to ensure that the Life Sciences Cloud for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225704e753">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225704e756">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225704e759">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d225704e753 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">From an Attendee Visit, Account Card quick actions (such as Inquiry, Last Visit,
              Survey , Attendee Visit, and Send Email) didn't work.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">Account Card quick actions now work.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">The Visits to Submit page would sometimes display visits that had already been
              submitted.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">The Visits to Submit page now displays only visits that have not yet been
              submitted.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">The Provider Account Territory information job would fail to process some
              records.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">The Provider Account Territory information job now correctly processes all
              records.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">Users who didn't manage sample inventory in Life Sciences Cloud would see a warning
              when signing and submitting a Visit with Samples. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">
              <p style="margin-bottom:0;">Inventory validation is now performed only for users who manage inventory in Life
                Sciences Cloud.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">Use of custom objects and fields would prevent the Visits page from loading.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">The Visits page now works correctly with custom objects and fields.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">The list of products shown in the Samples and Direct to Practitioner sections of Visit
              Management pages would be different between the web and mobile interfaces.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">The list of products shown on web and mobile Visit Management pages is now
              identical.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">Users were unable to allocate expenses.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">Expenses can now be allocated.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">The Edit Visitors window would throw a null-pointer exception when no profiles were
              selected in Visitor Settings.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">The Edit Visitors window now works correctly regardless of whether any profiles have
              been selected in Visitor Settings.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d225704e753 ">Inventory Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">The audit-related user perms, Request audits of multiple Inventory Count Assessment
              records and Perform audits of Inventory Count Assessment records, were not accessible to the
              user. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">The issue has been resolved and the Request audits of multiple Inventory Count
              Assessment records and Perform audits of Inventory Count Assessment records user perms are
              accessible to the user.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">While acknowledging a product transfer, the Quantity on Hand field in the Product Item
              record and the Remaining Quantity field in the Product Batch Item record were being updated
              when users clicked on the Save button.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">The issue has been fixed, and the Quantity on Hand field in the Product Item record
              and the Remaining Quantity field in the Product Batch Item record are updated when users
              click Submit during the acknowledgment of a product transfer.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">Users weren’t able to add comments in Inventory Operation records.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">The issue has been resolved and users can now add comments in Inventory Operation
              records.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">The page layout for Product Disbursement wasn’t visible in the Object Manager.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">The page layout for Product Disbursement is now visible in the Object Manager.
            </td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">After a visit is submitted, users couldn’t update the Inventory Count Reference field
              in the related Product Disbursement record.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">The issue is now resolved and users can update the Inventory Count Reference field in
              the related Product Disbursement record after a visit is submitted.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e753 ">Consent Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">Opening the Consent wizard and attempting to add a new email on the recipient page
              throws a component execution error when the Communication Subscription record isn’t in the
              expected status.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">The Consent wizard now handles Communication Subscription status changes correctly,
              and adding a new email no longer triggers the component execution error.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e753 ">Time Off Territory</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">A visit could be created during a Time Off Territory (TOT) event, bypassing the
              overlapping rule which should have prevented the creation.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">Visit creation is now correctly blocked during a Time Off Territory event. </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d225704e753 ">Data change request</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">A DCR record was not getting created when creating an HCP account or an HCO account
              using this combination: Update Type = Don’t apply changes immediately and Record Creation
              Approval = Yes.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">The DCR record is now created when using this combination.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">When users approve or reject data change requests from the internal DCR tab, the
              status for Healthcare Provider records and Provider Affiliations doesn't change to active or
              inactive.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">The status of the rejected Healthcare Provider records now update to inactive, and
              approved Provider Affiliation records now update to active when processed from the internal
              DCR tab.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">The HealthcareProviderRefetchingBatch job fails with Too many SOQL queries:201 error
              because the getRecordTypeNameFromSObject method is being called inside a loop in the DCR
              service handler.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">The SOQL query was moved outside the loop to prevent multiple executions, making sure
              the HealthcareProviderReferencingBatch job runs without exceeding the query limit.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d225704e753 ">Lists and Filters</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">When users select an account from the Accounts tab and click Select and Add, the
              selected account isn't shown on the resulting window.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">Users can now select and add an account to a new list or an existing list.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">Some quick actions are missing in the More Actions menu for individual
              accounts.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">
              <p style="margin-bottom:0;">The issue was resolved by making sure the quick actions are properly configured and
                displayed in the More Actions menu for all accounts.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e753 ">Activity Plan</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">The deprecated Account Activity Goal and Activity Plan Lightning App Builder
              components were appearing in the Home Page and Account record pages, without being flagged
              as “Deprecated”.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">The deprecated components, Account Activity Goal and Activity Plan, are now flagged as
              “Deprecated” in the Lightning App Builder.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e753 ">Account Search</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">The HealthcareProviderFlatteningBatchJob failed due to Salesforce governor limits,
              specifically the "Too many SOQL rows: 50001" error.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">The job was optimized by refining the database queries to fetch only necessary
              records. Unnecessary queries were further eliminated by skipping the DCR logic, as DCR
              processing was not required for this job.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e753 ">Account Merge</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">Merging of accounts was failing because CommSubConsentCmplSnpsht fields were not
              accessible.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">Made the CommSubConsentCmplSnpsht fields accessible and now accounts can be
              merged.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e753 ">Activity Timeline</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">Incorrect labels were shown for the values in the Type dropdown on the Activity
              Timeline tab.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">
              <p style="margin-bottom:0;">Correct labels are now shown for the values in the Type dropdown.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e753 ">Territory Management Jobs</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">Duplicate entries of the Territory Management job unexpectedly appeared when a job is
              run or scheduled.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">The child records of the job were filtered out. This ensures that duplicate entries
              are not shown and only one entry per parent batch job appears.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e753 ">Provider Account Territory Info</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">The Provider Account Territory Info component’s title showed an inaccurate
              name.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">The component’s title is updated to the correct name, Provider Account Territory
              Information, to ensure accuracy across the user interface.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d225704e753 ">Calendar</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">When a visit is created by dragging an account or address to the calendar grid, the
              territory name isn’t populated.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">The territory name is now populated when a visit is created by dragging an account or
              address to the calendar.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e756 ">When creating a visit from the Calendar, the visit duration incorrectly defaults to 30
              minutes even though a specific default duration has been defined.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e759 ">
              <p>The visit now correctly uses the defined default visit durations when creating a visit
                from the Calendar.</p>
              <ul>
                <li>If a default duration is defined, the defined duration is used.</li>

                <li>If no default duration is defined, the visit duration defaults to 30 minutes.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Version 258.9.0.0

This patch contains fixes to ensure that the Life Sciences Cloud for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225704e1104">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225704e1107">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225704e1110">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1104 ">
              <p style="margin-bottom:0;">Inventory Management</p>
            </td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1107 ">A random inventory storage address is shown for sales reps without an address in the
              Inventory Management screen.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1110 ">Corrected the address mapping logic to ensure accurate user association.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1104 ">Account Summarization</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1107 ">Scratch org definitions included unnecessary summarization and agent
              preferences.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1110 ">Removed these components to streamline the configuration.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d225704e1104 ">Object Metadata Cache Configuration </td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1107 ">Users are unable to save records containing SOQL filter conditions with the variable
              {STI.OBJ.IDS} in the Object Metadata Cache Configuration window.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1110 ">Added support for the {STI.OBJ.IDS} SOQL variable. Users can now save records with
              SOQL filter conditions containing this variable.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1107 ">The Web-to-Mobile Sync checkbox in the Object Metadata Cache Configuration window
              incorrectly shows its status even when it was selected.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1110 ">The display error has been fixed and the checkbox now accurately reflects the status
              when it’s selected.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1107 ">Permission set assignments were incorrectly shown when viewing assignments for an
              object metadata cache configuration.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1110 ">The display error has been fixed to show only profile assignments.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1104 ">External Search</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1107 ">Searching externally for business license records using the isActive field resulted in
              the invalid conversion of data type from Boolean to String.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1110 ">The underlying issue is resolved. In case of a failure due to unsupported fields in
              the external search criteria, an error message specifying the field appears.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1104 ">Surveys</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1107 ">Users encountered an error when attempting to view Surveys during a visit due to
              missing Apex class access in the LifeSciencesCore permission set.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1110 ">Added the VisitInvitationFetchStrategy class to the LifeSciencesCore permission set
              and included the Survey quick action to the Account page layout to make sure users have
              error-free access.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d225704e1104 ">Visit</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1107 ">A validation error is occurring on the visit creation screen requiring a production
              batch even when the settings were configured to not require it.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1110 ">Fixed the validation logic to align with the configured settings.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1107 ">The mobile app's Visit Engagement screens incorrectly show a sample limits error for
              sample products, even though a sample limit template isn’t assigned to a sample
              product.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1110 ">Fixed the validation to show the sample limits error only for sample products that are
              assigned to a sample template.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1104 ">Error Log Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1107 ">Clicking an error log hyperlink in the Error Log Management tile is causing a
              gack.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1110 ">Removed the hyperlink for error log numbers.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1104 ">Affiliations</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1107 ">The Affiliation List View isn’t displayed due to field-level security for the Phone
              and ParentId fields on the account object.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225704e1110 ">Removed these two fields from the underlying query as they were unused. </td>

          </tr>
        </tbody>
      </table>