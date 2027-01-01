---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33462a014c2606a153ef2755145ed405b22893b340a83886defc4bd0deca1cda
title: Patch Releases Spring `26
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_package_patch_releases_spring_26.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_package_patch_releases_spring_26.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c60bb208607169729994fd9de1c0e150379a5e462c7110c07e2568563e39403
description: We release patches periodically. Check back here for information on each Spring `26 patch release for the Life Sciences Cloud for Customer Engagement package.
products:
  - Life Sciences
release: "264"
---
# Patch Releases Spring \`26

We release patches periodically. Check back here for information on each Spring \`26 patch release for the Life Sciences Cloud for Customer Engagement package.

## Version 260.6.0.0

This patch contains fixes to ensure that the Life Sciences Cloud for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172483e46">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172483e49">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172483e52">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d172483e46 ">Advanced Search</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e49 ">HCP fields, including Specialty, are not visible in Advanced Search results.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e52 ">The issue is fixed by enabling Field-Level Security (FLS) for the affected HCP fields
              across user profiles and by explicitly adding these fields to the Search Result Layout or
              metadata configuration.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e49 ">The dependent picklist shows the wrong states for a country when multiple states share
              the same value code component.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e52 ">Fixed the issue to show the correct states for a country when multiple states share
              the same value code component.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e46 ">Visit Engagement</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e49 ">If there were a large number of Life Sciences products in the org, the Visit
              Engagement page could fail loading with the error Apex heap size too large.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e52 ">
              <p style="margin-bottom:0;">The product query logic is updated and now prevents heap-size errors by returning only
                qualified products for a territory.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e46 ">Activity Plan</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e49 ">On the web, the Activity Plan By Product Lightning App Builder component lacked the
              required configurations for enabling the enhanced Activity Plan Progress widget on the
              iPad.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e52 ">Admins can now choose to display the enhanced Activity Plan Progress widget on mobile
              devices by selecting a checkbox included in the updated Activity Plan By Product Lightning
              App Builder component.</td>

          </tr>
        </tbody>
      </table>

## Version 260.5.0.0

This patch contains fixes to ensure that the Life Sciences Cloud for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172483e133">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172483e136">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172483e139">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e133 ">Inventory Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e136 ">While editing an Inventory Operation record of type Transfer In and Transfer Out, the
              destination address is not visible.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e139 ">The issue has been fixed and the destination address appears as expected.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d172483e133 ">Affiliations</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e136 ">The Create Account button was incorrectly disabled after a validation error, forcing
              users to restart the account creation process.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e139 ">The Create Account button now remains active after a failed attempt. This allows users
              to correct their information and retry without starting over.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e136 ">In the account creation screen, the Role and Department dropdowns were incorrectly
              displaying internal API names instead of labels.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e139 ">Updated the dropdowns to ensure the correct display labels are shown for all
              affiliations.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e133 ">Account Search</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e136 ">Advanced search wasn’t working when dependent picklists with a multi-level dependency
              were configured in the Advanced Search field set.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e139 ">Advanced search now works as intended after adding dependent picklists to the Advanced
              Search field set.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e133 ">Sales Data</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e136 ">Sales charts would not display all products when their measure values were identical.
              When a user hovered over the grid, only one product was visible.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e139 ">All product names are now visible in the sales data grid, even when their values are
              the same.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e133 ">Territory Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e136 ">A NullPointerException occurred when searching for accounts outside the user’s
              territory. This was triggered when a FieldSetMapping configuration record did not have a
              corresponding LifeSciConfigAssignment record.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e139 ">Updated the underlying logic to include a null check, preventing the
              exception.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d172483e133 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e136 ">The list of values in a lookup field on the Visit Engagement page doesn't scroll,
              preventing users from selecting the intended values.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e139 ">The issue is resolved and long lists of values in lookup fields now scroll.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e136 ">Detailing products with Parent Brand Product with “Market” type were not displayed on
              the Visit Engagement page sidebar menu.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e139 ">Parent Brand Product’s Type filtering is removed so that detailing products are
              displayed regardless of the Parent Brand Product’s Type.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e133 ">Remote Engagement</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e136 ">The Remote Engagement with Microsoft Teams pilot feature disclaimer is missing from
              the Remote Engagement pages for Microsoft Teams in the Admin Console.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e139 ">Added a disclaimer for the Remote Engagement with Microsoft Teams pilot feature to the
              correct pages in the Admin Console.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e133 ">Intelligent Content</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e136 ">Emailed links to large presentations don’t open presentations correctly.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e139 ">Fixed the issue that caused large presentations not to load correctly.</td>

          </tr>
        </tbody>
      </table>

## Version 260.3.0.0

This patch contains fixes to ensure that the Life Sciences Cloud for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172483e287">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172483e290">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172483e293">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e287 ">Surveys</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e290 ">Users encounter an error when running the SurveyInvitationShareBatchJob.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e293 ">The issue is resolved, and SurveyInvitationShareBatchJob is now running
              successfully.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e287 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e290 ">The remaining quantities for Territory Product Quantity Allocation and Product Batch
              Item records were not updated for samples that do not require a signature from attendee
              visits when a group visit is submitted.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e293 ">The issue is fixed, and the remaining quantity of Territory Product Quantity
              Allocation and Product Batch Item records updates correctly.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e287 ">MS Teams</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e290 ">Remote visits with multiple attendees create duplicate Microsoft Teams calendar events
              and outbound emails for every participant.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e293 ">Remote visits with Microsoft Teams now generate a single calendar event and
              email.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e287 ">Inventory Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e290 ">When the user tries to edit an Inventory Operation record of type Return, the system
              throws an error.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e293 ">The issue has been fixed, and users can edit Inventory Operation records of type
              Return.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e287 ">Intelligent Content</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e290 ">Some emails fail to send when users send presentations as links to multiple
              accounts.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e293 ">Emails are now sent as expected.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d172483e287 ">Remote Engagement</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e290 ">When Twilio is the service provider for remote sessions, an error occurs when users
              change an in-person visit to a remote visit.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e293 ">Fixed the issue that caused users to see an error.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e290 ">When Twilio is the service provider for remote sessions, updating the visit date and
              changing the visit channel from remote to in-person sends two separate emails.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e293 ">Now, only the cancellation email is sent.</td>

          </tr>
        </tbody>
      </table>

## Version 260.2.0.0

This patch contains fixes to ensure that the Life Sciences Cloud for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172483e408">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172483e411">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172483e414">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e408 ">Account Search</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e411 ">Users encountered a Page Not Found error when using Advanced Search to search
              accounts.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e414 ">Resolved an error in Advanced Search to ensure account search results load
              correctly.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e408 ">Affiliations</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e411 ">The Customer Search functionality incorrectly determines the affiliated HCPs.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e414 ">Fixed the query logic to determine the affiliated HCPs correctly.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e408 ">Email</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e411 ">When sending emails from the desktop site, users can’t select email templates in the
              Send Email window.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e414 ">Users can now select email templates to send emails from the desktop site.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e408 ">Home Page</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e411 ">Some users see duplicates of general events in the Up Next agenda.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e414 ">Users no longer see duplicates of general events in the Up Next agenda.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e408 ">Intelligent Content</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e411 ">Users can add accounts as attendees for presentations even when the presentation’s
              targeting context is set to Restrict.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e414 ">When a presentation’s targeting context is set to Restrict, users can add only the
              accounts that the presentation is targeted for as attendees.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e408 ">Medical Insights</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e411 ">Users are unable to save new Subject Assignment records due to a system "permission"
              error that blocks the save workflow despite the user having expected access.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e414 ">Users can now create new subject assignment records without any errors.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e408 ">Surveys</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e411 ">The SurveyInvitationShareBatchJob is failing with a "Territory name cannot be null"
              error, which prevents the survey batch from running successfully.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e414 ">Updated the batch job logic to correctly fetch and populate the territory name from
              the source record before processing. Users can now run the batch job successfully.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d172483e408 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e411 ">No confirmation dialog was shown when deleting a product from Visit
              Information.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e414 ">Deleting a product from Visit Information now displays a confirmation dialog.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e411 ">After signing or submitting a Visit with a sample, the Disbursed Date field on the
              Product Disbursement record was empty.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e414 ">The Disbursed Date is now updated correctly on the Product Disbursement
              record.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e411 ">When trying to submit a visit with samples, users encounter an error if there is an
              attendee visit in the USA794 org.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172483e414 ">Fixed the issue, and users can now submit visits without an error.</td>

          </tr>
        </tbody>
      </table>