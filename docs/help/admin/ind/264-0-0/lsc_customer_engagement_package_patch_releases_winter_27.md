---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 341b96c1976662ad4cf9d95df1a1543106c5fe525d956df3c79b4ea9e0bf43f9
title: Patch Releases Winter `27
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_package_patch_releases_winter_27.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_package_patch_releases_winter_27.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fb1120ba4ac9105ae0fb5c5451329f13b67d9ea898ef5765b905334664de971
description: We release patches periodically. Check back here for information on each Winter `27 patch release for the Life Sciences Cloud for Customer Engagement package.
products:
  - Life Sciences
release: "264"
---
# Patch Releases Winter \`27

We release patches periodically. Check back here for information on each Winter \`27 patch release for the Life Sciences Cloud for Customer Engagement package.

## Winter \`27 Release

To view the release notes for Winter \`27, see [Life Sciences](https://help.salesforce.com/s/articleView?id=release-notes.salesforce_release_notes.htm&release=264&language=en_US).

To view patch release notes for the Life Sciences Cloud mobile app,see [Patch Releases Winter \`27](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_mobile_patch_releases_winter_27.htm&release=264.0.0&type=5 "We release patches periodically. Check back here for information on each Winter `27 patch release for the Life Sciences Cloud mobile app.").

## Version 264.16.0.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

  
| Feature | Issue | Description |
| --- | --- | --- |
| Account Ratings | For field users with shared access to a rating record, updates appeared in the History related list, but not in the History section of the Ratings component on the Account page. | The Ratings component on the Account page now shows rating history to field users with access. |
| Activity Timeline | An attendee's group visit didn't appear in their Activity Timeline without a selected address because the component filtered by participant addresses instead of the parent account's address. | The Activity Timeline now shows attendees' group visits when no address is selected. |
| Event Management | Clicking New on Subject Assignments showed an insufficient access error instead of the available subjects when Check eligibility for subject presentation setting was turned off and Expert Subject Training API Name was blank. | Subject Assignments now shows the available subjects when the Check eligibility for subject presentation setting is turned off and Expert Subject Training API Name is blank. |
| Home Page | The Up Next component on the Home page applied different visit visibility and filtering rules on the desktop site than in the Life Sciences Cloud mobile app. | The Up Next component now applies consistent rules on the desktop site and in the Life Sciences Cloud mobile app, showing owned planned visits with a future end time in the active territory and excluding attendees' group visits. |
| Planner | In the Planner Accounts Aligned view, searching by name returned no results if another record in the territory had that term in its address. | The Accounts Aligned search now returns records matching the entered term by name or address. |
| Visit Management | On the desktop site, users could submit a visit even when its planned start date differed from a digital signature date on the parent or attendee record. | Submission is now blocked if the parent visit's planned start date doesn't match a digital signature date on that record or an attendee's. |

## Version 264.15.0.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

  
| Feature | Issue | Description |
| --- | --- | --- |
| Field Email | On the desktop site, the subject dropdown didn't appear for email templates when the Edit Subject Before Sending org setting or the Edit Subject Line template setting was off, so emails always used the template subject. | The subject dropdown now appears for templates with multiple subjects. The Edit Subject Before Sending and Edit Subject Line settings now control only whether users can select the Other option and enter a custom subject. |
| Intelligent Content | Charts and other images in uploaded PDF presentations appeared pixelated in the Intelligent Content player when enlarged to fit a large window. | The Intelligent Content player now displays enlarged images in PDF presentations clearly. |
| Product Management | Removing a product alignment from a parent territory with a large hierarchy failed, leaving the product visible to field users and causing a duplicate record error when it was realigned. | Product alignments can now be removed from large territory hierarchies without creating duplicate rules when realigned. |
| Sample Inventory Management | When a product request exceeded allocation or quantity limits, it was saved in a final status instead of the configured approval required status and skipped manager approval despite an over-allocation warning. | Product requests that exceed allocation or quantity limits are now saved in the configured approval required status and sent for manager approval, or returned to their previous status when they can't be saved. |

## Version 264.13.0.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:32.89473684210527%">
          <col style="width:33.881578947368425%">
          <col style="width:33.223684210526315%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e268">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e271">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e274">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d177388e268 ">Account Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e271 ">In the Account Team component in the Life Sciences Cloud mobile app, date and time
              fields such as Last Visit Date and Next Visit Date showed unformatted system values instead
              of dates and times formatted for the user.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e274 ">Updated the Account Team component to show date and time fields in the format set by
              the user's Locale setting.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e271 ">For accounts created through a data change request (DCR), the Preferred Address field
              on the account's territory information stayed blank, and affiliations, specialties, and
              addresses created upon DCR approval were inactive.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e274 ">Updated account creation through DCRs to populate the Preferred Address with the
              account's primary address, including when the address is added later, and to create
              affiliations, specialties, and addresses as active records.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e268 ">Account Merge</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e271 ">For merge requests that used external IDs, the account merge job ignored the Override
              Blank Values setting, so blank fields on the winning account weren't filled. The merge
              request also didn't show which accounts were matched.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e274 ">Updated the account merge job to apply the Override Blank Values setting for merge
              requests that use external IDs and to record the matched accounts on the merge
              request.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e268 ">Calendar</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e271 ">In the calendar, expanding a healthcare provider account in the Aligned account list
              showed an error when the default account filter configuration included a column that the
              account details panel doesn't support.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e274 ">Updated the account details panel to skip unsupported columns so accounts expand and
              display the remaining columns.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e268 ">Consent Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e271 ">The consent component didn't refresh correctly after users saved their
              changes.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e274 ">Updated the consent component to refresh correctly after users save their
              changes.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d177388e268 ">Lists and Filters</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e271 ">In the Bulk Update window on the desktop site, selecting a person account picklist
              field showed an empty editor, so users couldn't select a value.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e274 ">Updated the Bulk Update window to show person account picklist fields and their valid
              values.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e271 ">In account filters on the desktop site, saved Product conditions in the Provider
              Account Product Information filter showed the product ID instead of its name and couldn't be
              searched by name when the product wasn't in the user's active territory.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e274 ">Updated account filters to show the product name in saved product conditions.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e271 ">In the Life Sciences Cloud mobile app, the Next Best Customer quick action label
              appeared in English or was translated incorrectly for non-English language settings.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e274 ">Added the correct translations for the Next Best Customer quick action label in all
              supported languages.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e268 ">Ratings</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e271 ">In the Ratings layout, products assigned to a parent territory with the Territory
              Inclusion type also became available to its child territories.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e274 ">Updated the Ratings layout so products assigned with the Territory Inclusion type are
              available only to the assigned territory.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e268 ">Sample Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e271 ">When sample limit jobs were run programmatically, a generic error appeared instead of
              the actual validation message.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e274 ">Sample limit jobs now return the actual validation message when they're run
              programmatically.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e268 ">Security</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e271 ">Some list and data components retrieved records without fully validating requests or
              enforcing users' sharing, object, and field-level permissions.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e274 ">Updated list and data components to validate requests and enforce users' sharing,
              object, and field-level permissions when retrieving records.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d177388e268 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e271 ">Saving a visit with a territory-aligned brand product failed with an invalid product
              error when the product's parent therapeutic area wasn't assigned to the territory.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e274 ">Updated visit product validation to allow territory-aligned brand products when their
              parent therapeutic area isn't assigned to the territory.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e271 ">On the desktop site, the Next Scheduled Visit card showed the delete action to users
              without permission to delete visits, and selecting it caused an error.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e274 ">Updated the Next Scheduled Visit card to show the delete action only to users with
              permission to delete visits or provider visits.</td>

          </tr>
        </tbody>
      </table>

## Version 264.11.0.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.003300330033%">
          <col style="width:33.66336633663366%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e453">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e456">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e459">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e453 ">Account Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e456 ">The Life Sciences Cloud Related List component showed Currency ISO Code instead of
              Currency on custom objects.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e459 ">Updated the LSC Related List component to display Currency on custom objects.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e453 ">Account Merge</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e456 ">When two accounts were merged, the active Healthcare Provider Specialty, Business
              License, and Healthcare Provider NPI records moved to the winning account but were set to
              inactive.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e459 ">Updated account merge so that the moved Healthcare Provider Specialty, Business
              License, and Healthcare Provider NPI records retain their active status.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e453 ">Activity Plan</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e456 ">Bulk rejection of Provider Activity Plan Adjustment records failed with a duplicate ID
              error when multiple adjustments referenced the same provider activity goal measure.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e459 ">Updated adjustment processing so each provider activity goal measure is updated only
              once when referenced by multiple adjustments.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e453 ">Activity History</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e456 ">The Activity Timeline displayed the "No Items" message when it first loaded, even when
              an account had visits. Future visits appeared only after users scrolled up.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e459 ">Updated the Activity Timeline to show the account's current and future visits when it
              first loads, without requiring users to click View or scroll up.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d177388e453 ">Data Change Request</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e456 ">When a data change request created with Apply Changes Immediately was rejected,
              changed field values weren’t restored to their previous values when the data steward’s
              preferred country differed from the managed fields’ country.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e459 ">Updated data change request rejection to restore applied field values when the request
              is rejected, regardless of the data steward’s preferred country.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e456 ">When Data Change Request (DCR) was active for accounts, inserting many accounts in a
              single transaction failed with a SOQL query limit error if the user didn’t have a user
              additional info record.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e459 ">Updated DCR processing to support bulk account inserts by a user without a user
              additional info record.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e453 ">Email</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e456 ">In the Send Email wizard, returning to template selection and clicking Next without
              selecting the template again removed consent types and email address restrictions from the
              recipient list.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e459 ">Updated the Send Email wizard to retain the selected template’s communication
              subscription and show consent types and email address restrictions in the recipient
              list.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e453 ">Intelligent Content</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e456 ">In Intelligent Content, the Favorites tab didn’t display favorite presentations loaded
              after the first batch. Scrolling or clearing a search displayed presentations that weren’t
              favorites.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e459 ">Updated the Favorites tab to display all favorite presentations and only favorite
              presentations. Updated the Presentations and My Presentations tabs to display the full list
              after users switch tabs.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e453 ">Multi-Object Components</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e456 ">In the Multi-Object Record View component, a related section changed to a blank create
              form with the Master record type layout after automation updated the account.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e459 ">Updated the Multi-Object Record View component to display the correct record type
              layout and current values when records are updated.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e453 ">Planner</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e456 ">The bulk delete option in Calendar deleted visits, events, time off territories, and
              to-dos owned by other users when those records were shared with the current user.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e459 ">Updated Calendar bulk delete so users can remove only records they own.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e453 ">Surveys</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e456 ">Creating a large number of survey subjects in a single transaction failed, and no
              invitation sharing records were created.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e459 ">Updated survey invitation sharing to process large batches of survey subjects and
              create sharing records.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e453 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e456 ">The Visit Engagement page didn't show Translation Workbench overrides for some custom
              labels and showed the default text or the label name instead.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e459 ">Updated the Visit Engagement page to load the missing custom labels.</td>

          </tr>
        </tbody>
      </table>

## Version 264.10.0.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

  
| Feature | Issue | Description |
| --- | --- | --- |
| Account Search | The multi-select picklists on the Create Account page showed values from all record types rather than filtering by the selected account record type. | Multi-select picklists on the Create Account page now display only values assigned to the selected record type and automatically clear unpermitted values. |
| Activity Plan | Shared goals weren't calculated when only product-level shared measure types were configured, because the calculation required an account-level shared measure type to run. | Shared goal calculations now run when either account-level or product-level shared measure types exist, removing the requirement for an account-level measure type. |
| Planner | The Calendar displayed holidays across all business hours, preventing field reps from scheduling downtime on holidays specific to other regions. | The Calendar now displays only holidays mapped to the user's business hours, checking profile-level Planner Administration settings before falling back to org-level or default hours. |
| Provider Affiliations | Affiliations Network View fails to load with custom picklist or checkbox fields in the ProviderAffiliation Product Filters field set. | The Affiliations Network View now supports custom picklist and checkbox fields, loading as expected and filtering affiliations by selected values. |
| Provider Classification Ratings | When the label of a standard object was renamed, adding a new rating to the Rating Layout for that object failed with a null pointer object error. | Rating Builder now identifies renamed objects when adding ratings, displaying a clear error message if an object can't be resolved. |
| Surveys | In Lightning App Builder, the help text for the survey retake and response pre-fill properties described deprecated behavior. | Removed the outdated help text from both properties while keeping their labels and default values. |

## Version 264.9.0.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.003300330033%">
          <col style="width:33.66336633663366%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e748">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e751">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e754">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d177388e748 ">Activity Plan</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e751 ">Clicking View Details in the Activity Plan by Product component caused an error when a
              custom object with a custom account lookup was configured as the activity object.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e754 ">Viewing Activity Plan details now works as expected for custom activity objects, and
              date fields display the correct date range.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e751 ">When an Activity Plan calculation batch failed or was aborted, subsequent runs failed
              and couldn't start without a manual reset.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e754 ">Activity Plan calculation jobs can now start after a previous run fails or is aborted,
              without requiring a manual reset, while still preventing concurrent runs.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e748 ">Intelligent Content</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e751 ">In the Presentation Player, presentation titles, asset names, and dynamic content
              could run unintended scripts.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e754 ">Enhanced content handling and validation to improve security in the Presentation
              Player.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e748 ">Key Account Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e751 ">For users in time zones behind Coordinated Universal Time (UTC), date fields such as
              Assessment Task Due Date appeared one day earlier on the Account Plan Objectives and Import
              Stakeholders pages.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e754 ">Date fields on the Account Plan Objectives and Import Stakeholders pages now display
              the correct date across all time zones.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e748 ">Surveys</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e751 ">In Lightning App Builder, the survey list view component displayed outdated help text
              for survey retake and pre-fill response settings.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e754 ">Removed the outdated help text from both survey settings.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e748 ">Territory Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e751 ">In the Territory Switcher, territories sharing the same name hid subordinate
              territories and caused the first duplicate territory to activate regardless of which one a
              user selected.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e754 ">The Territory Switcher now identifies territories uniquely, ensuring all subordinate
              territories appear and the correct territory activates.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d177388e748 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e751 ">The View Remote Engagement Details link under the Channel field on remote visits
              didn't apply the customized label configured in the mobile app.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e754 ">The View Remote Engagement Details link now applies customized labels consistently
              across both the desktop site and the mobile app.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e751 ">When starting a visit from an Intelligent Content presentation and opening an attendee
              visit, the attendee section showed an error and displayed the parent visit's account instead
              of the attendee's account.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e754 ">Attendee visits now open without errors and display the correct attendee account when
              launched from a presentation.</td>

          </tr>
        </tbody>
      </table>

## Version 264.8.0.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.003300330033%">
          <col style="width:33.66336633663366%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e878">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e881">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e884">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e878 ">Activity History</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e881 ">The Activity Timeline displayed emails sent by other users even though the filter was
              set to "Mine".</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e884 ">Updated the Activity Timeline so the "Mine" filter displays only the user's sent and
              scheduled emails.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d177388e878 ">&nbsp;</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e881 ">Activity plan calculations converted activity timestamps to the owner's time zone,
              causing activities near the plan period's start or end date to be counted in adjacent
              plans.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e884 ">Updated the activity plan calculation to evaluate dates without converting timestamps
              to the owner's time zone, ensuring activities fall into the correct plan period.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e881 ">Goal progress calculations failed when using product-based measures linked to accounts
              through a parent object, causing planned and completed counts to display as zero or outdated
              values.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e884 ">Updated the goal progress calculation to correctly retrieve activity records when
              using parent object account lookups, ensuring planned and completed counts update as
              expected.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e881 ">The nightly activity plan calculation skipped record groups when updating unconfigured
              territory count fields, causing goal activity values to be lower than expected without
              reporting errors.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e884 ">Updated the activity plan calculation to skip unconfigured territory updates, process
              changed records, and report errors, keeping goal values accurate.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e878 ">Account Merge</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e881 ">Merging accounts by using the merge-with-status API endpoint failed with an error when
              identifying accounts using external IDs.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e884 ">Updated the API endpoint to allow successful account merges when using external
              IDs.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d177388e878 ">Email</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e881 ">When using the Send Unless Recipient Opted Out setting, emails sent to HCPs without an
              active consent record were canceled instead of delivered.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e884 ">Updated email processing to ensure emails are delivered to recipients without an
              explicit opt-out.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e881 ">In the Life Sciences Admin Console, assigning a territory to an email template failed
              to save if another territory model shared the same territory name.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e884 ">Updated email template territory assignments to save correctly when identical
              territory names exist across multiple territory models.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e878 ">Event Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e881 ">Adding attendees to a managed event caused UI issues, including hidden attendee
              counts, persisting error messages, and uncleared selections after canceling.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e884 ">Updated attendee selection for managed events to display counts, dismiss error
              messages, and reset choices upon cancellation.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d177388e878 ">Lists and Filters</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e881 ">Field reps encountered an error when trying to save account list filters that included
              the unsupported Starts With operator.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e884 ">Corrected account list filters to support valid filter criteria without causing
              errors.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e881 ">Quick actions on the Account List page failed to follow the sort order configured in
              the Admin Console.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e884 ">Updated the Account List page to display quick actions in the sort order configured in
              the Admin Console.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e878 ">Intelligent Content</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e881 ">Replacing a presentation's PDF failed with a system error when mapping a mix of new
              and existing pages in the Life Sciences Admin Console.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e884 ">Updated PDF replacement handling so presentations save successfully when combining new
              and updated page mappings.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e878 ">Remote Engagement</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e881 ">Presentations that took time to load appeared blank when shared during a remote
              engagement.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e884 ">Updated presentation sharing in remote engagements to ensure slow-loading
              presentations display correctly.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e878 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e881 ">The Visit Preview in calendar displayed fields that were restricted by field-level
              security.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e884 ">Updated the Visit Preview in calendar to apply field-level security, hiding restricted
              fields from users without access.</td>

          </tr>
        </tbody>
      </table>

## Version 264.7.0.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.003300330033%">
          <col style="width:33.66336633663366%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e1062">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e1065">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e1068">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1062 ">ActivityHistory</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1065 ">Selecting the User Activity filter in the Activity Timeline failed to apply territory
              restrictions to email activities, leaving sent and scheduled emails visible outside the
              user's territory.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1068 ">Territory filtering now applies to sent and scheduled email activities when filtering
              the Activity Timeline by user activities.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1062 ">Data Change Request</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1065 ">Field reps couldn’t create a provider affiliation from an account’s Affiliations
              related list when Affiliation Type was set to Hard and the account had an External ID
              because external data change request processing failed.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1068 ">Corrected external data change request processing so field reps can successfully
              create provider affiliations with Affiliation Type set to Hard for accounts with an external
              ID.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d177388e1062 ">Medical Inquiry</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1065 ">After submitting and signing a medical inquiry with an active after-save flow, syncing
              failed to update the status from Draft to Submitted and prevented subsequent flow
              processing.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1068 ">Updated medical inquiry submission processing, so the Submitted status synchronizes
              successfully and active after-save flows execute as expected.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1065 ">Creating an inquiry displayed validation error messages that weren't fully translated
              into the user's configured language.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1068 ">Inquiry validation errors now display translated text in the user’s configured
              language.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1062 ">Lists and Filters</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1065 ">The Healthcare Provider Specialty filter ignored the field set configured in Admin
              Console, showing unconfigured fields and omitting configured fields.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1068 ">The Healthcare Provider Specialty filter now displays only the fields in the field set
              configured for the user’s profile in Admin Console.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d177388e1062 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1065 ">When no Healthcare Organizations matched a visit’s addrees, the HCO account picker
              showed no results until field reps entered search text, even when eligible territory
              accounts were available.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1068 ">The HCO account picker now shows eligible territory accounts without requiring search
              text.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1065 ">After field reps edited and resubmitted an unlocked visit, the visit page continued to
              show Planned instead of Completed until they manually refreshed the browser.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1068 ">The visit page now refreshes after a submission, showing the updated status without a
              manual browser refresh.</td>

          </tr>
        </tbody>
      </table>

## Version 264.6.0.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e1180">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e1183">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e1186">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1180 ">Account Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1183 ">When an account's territory had no preferred address, it defaulted to the most
              recently modified address, which could result in an inactive or non-primary address being
              used.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1186 ">Corrected the address selection so that the preferred address is now set to the
              account's active primary address.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d177388e1180 ">Activity History</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1183 ">Planned visits in the Activity Timeline showed the link text configured for submitted
              visits instead of their own configured link text.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1186 ">Corrected the Activity Timeline on the desktop site so that planned visits and
              submitted visits each show their own configured link text, consistent with the Life Sciences
              Cloud mobile app.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1183 ">When a profile-specific container object was configured for custom activity types, the
              Activity Timeline showed custom activities from the org-level container object
              instead.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1186 ">The Activity Timeline now shows custom activity types from the container object
              configured for the user's profile.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1180 ">Data Change Request</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1183 ">Editing part of a managed address field, such as the city in Billing Address, didn't
              create a data change request (DCR). </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1186 ">Updated DCR processing to detect changes to the individual parts of an address field.
              Edits to a managed address field now create a DCR.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d177388e1180 ">Email</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1183 ">The Update Fragment Sharing Rules action on email templates didn't check user
              permissions, so any user with access to it could update fragment sharing across the org. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1186 ">Users without the required permission can't update fragment sharing.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1183 ">Clicking Update Fragments on an email template showed a permission error to all users,
              including users with the Life Sciences Commercial Admin permission set. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1186 ">Users with permission to manage Life Sciences settings can now update fragments
              including users assigned a copy of the Life Sciences Commercial Admin permission
              set.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1183 ">Emails sent from the desktop site to recipients with expired communication
              subscription consent were queued without an error, while the Life Sciences Cloud mobile app
              blocked them. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1186 ">Consent is now checked before emails are queued. If any recipient lacks valid consent,
              no emails are queued, and field reps see an error listing those recipients.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d177388e1180 ">Intelligent Content</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1183 ">The Upsert function in the Presentation Player didn't support custom objects on the
              desktop site, although it did in the Life Sciences Cloud mobile app.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1186 ">The Upsert function now supports custom objects on the desktop site.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1183 ">During Remote Engagement sessions, when a PDF presentation failed to download or
              display, the loading spinner stayed on the screen indefinitely, and field reps couldn't
              retry. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1186 ">An error message now replaces the spinner when a PDF present fails to load, and field
              reps can retry the download.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1183 ">On the Content tab, some active presentations aligned to the field rep's territory
              failed to appear while browsing, despite being findable using search. Manually reactivating
              an affected presentation only restored its visibility for two to three days.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1186 ">All active presentations aligned to the field rep's territory now appear consistently
              when browsing the Content tab.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d177388e1180 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1183 ">When the Show Recent Details and Product Selector settings were turned on, the Add
              Product window on visits listed products alphabetically instead of the priority order
              configured in the Territory settings.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1186 ">Products now appear in the priority order configured for the field rep's territory, or
              in their default sort order when no priority is set.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1183 ">MS Teams remote visits didn't show the View Remote Engagement Details link or attendee
              invitation status after an earlier fix hid the Start Remote Engagement button.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1186 ">The View Remote Engagement Details link and attendee invitation status now appear on
              MS Teams remote visits. The Start Remote Engagement button stays hidden on MS Teams
              visits.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1183 ">Selecting a presentation while creating a visit added expired key messages to the
              product details, although selecting the product directly excluded them.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1186 ">Expired key messages no longer appear because key message dates are now checked
              against the visit date.</td>

          </tr>
        </tbody>
      </table>

## Version 264.5.0.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e1356">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e1359">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e1362">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1356 ">Account Merge</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1359 ">Merging requests using external record identifiers failed with a system error.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1362 ">Updated merge request processing so merge requests that use external IDs complete
              successfully.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d177388e1356 ">Email</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1359 ">The success notification displayed after clicking Update Fragments on an email
              template appeared greyed out and unreadable.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1362 ">Corrected the success notification styling so the confirmation message displays
              clearly after updating email template fragments.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1359 ">Email templates showed inflated fragment counts when an org contained multiple
              fragments sharing the same name.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1362 ">Updated email templates to link unique fragment names, ensuring the displayed fragment
              count matches the uploaded template.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1356 ">Intelligent Content</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1359 ">Selecting a new slide from the presentation menu didn't update the healthcare
              professional's presentation view.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1362 ">Selecting a slide from the presentation menu now updates the healthcare professional's
              view as expected.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1356 ">Remote Engagement</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1359 ">Changing slides while in picture-in-picture mode updated the view for field reps but
              didn't update the healthcare professional's view.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1362 ">Slide navigation in picture-in-picture mode now updates the presentation view for both
              field reps and healthcare professionals.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1356 ">TimeOffTerritory</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1359 ">Users could save Time Off Territory records from the Calendar tab without entering
              required start and end dates.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1362 ">Enforced required Start Date and End Date fields on Time Off Territory records
              ensuring users enter both dates to save the record.</td>

          </tr>
        </tbody>
      </table>

## Version 264.4.0.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e1466">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e1469">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e1472">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d177388e1466 ">Inventory Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1469 ">In the Return to Sender window, users could save the record without completing
              required fields, and custom fields added to the standard field sets sometimes didn't
              appear.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1472 ">The Return to Sender window now enforces required fields before saving and displays
              the custom fields added to its field sets.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1469 ">When users entered an actual count of 0 during an Inventory Count, the product batch
              item's remaining quantity was cleared instead of set to zero, and the batch item was marked
              inactive.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1472 ">Entering an actual count of 0 now sets the product batch item's remaining quantity to
              zero and keeps the batch item active.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d177388e1466 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1469 ">Users couldn't launch a future-dated Remote Visit that had no Samples or DTPs because
              a validation incorrectly blocked the action. The same visit could be launched on
              mobile.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1472 ">Users can now launch a future-dated Remote Visit without Samples or DTPs on the
              desktop site, matching the behavior on the Life Sciences Cloud mobile app.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1469 ">On the web, the Survey Status values In Progress and Completed on the Visit Surveys
              tab appeared in English regardless of the user's language.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1472 ">All Survey Status values on the Visit Surveys tab now display in the user's
              language.</td>

          </tr>
        </tbody>
      </table>

## Version 264.3.0.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e1547">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e1550">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177388e1553">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d177388e1547 ">Account Search</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">Creating a Provider Affiliation record displayed the record type selection screen even
              when only one record type was available.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">The record creation workflow now automatically selects the single available record
              type and skips the selection screen.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">When a duplicate rule blocked account creation, correcting duplicate values caused the
              Create button to disappear, requiring field reps to restart the workflow.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">The Create button now stays available after duplicate values are corrected, allowing
              field reps to save without reopening the window.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d177388e1547 ">Consent Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">The Capture Consent quick action was missing from the visit engagement page,
              preventing field reps from recording consent from that workspace.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">The Capture Consent quick action button now appears on the Visit Engagement
              page.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">Entering edit mode on a record with captured verbal consent left the Verbal Consent
              checkbox selected instead of resetting like other consent proof types.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">The Verbal Consent checkbox now resets when entering edit mode, matching other proof
              types, and retains its original value if editing is canceled.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1547 ">Email</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">Remote Engagement emails stayed stuck in retry status and couldn't deliver to contacts
              with configured email addresses due to an unexpected verification error.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">Remote Engagement emails now deliver successfully to contacts with configured email
              addresses without triggering sender verification errors.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d177388e1547 ">Event Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">Monetary cap recalculations failed whenever cap criteria referenced a field through a
              custom lookup relationship.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">Cap criteria evaluation has been updated to support custom lookup relationships so
              monetary cap recalculations complete successfully.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">Updating or deleting an estimated expense allocation didn't recalculate total
              expenses, which allowed subsequent allocations to exceed monetary caps without
              warning.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">Deleting or updating an expense allocation now recalculates total expenses, ensuring
              monetary cap spending limits are enforced accurately.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">Estimated expense allocations that aren't created through the Managed Event record
              page couldn't be blocked if they exceeded parent estimated expense amounts.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">The validation now blocks any participant allocation that exceeds parent estimated
              expense amounts regardless of how the record is created.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">Estimated expense allocations that aren't created through the Managed Event record
              page could save for participants assigned to a different event. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">The validation has been updated to ensure participant allocations save only when the
              participant belongs to the same event as the expense.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">When no allowed attendance statuses were configured for visits, the window for
              creating visits displayed all attendees, including those with invalid statuses.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">The window for creating visits now shows no attendees when attendance statuses aren't
              configured and provides clear setup guidance to administrators.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1547 ">General</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">Default values based on record merge fields were left out of Generic Workflow Record
              Update actions, leaving form fields blank upon opening.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">Default value handling now populates record merge field values in action forms and
              applies them when saved.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1547 ">Generic Workflow</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">Experience Site users couldn't save updates to communication subscription preferences
              because an internal workflow permission check incorrectly blocked them.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">The workflow permission check for Experience Site users has been bypassed so that
              communication subscription preference updates save successfully.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d177388e1547 ">Product Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">Users assigned cloned versions of the admin permission set were denied access to
              administrative areas like product hierarchy because checks relied on exact API
              names.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">Permission checks now evaluate granted permissions rather than hardcoded permission
              set names, granting the expected access to the cloned permission sets</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">Screen readers didn't announce field validation error messages because errors weren't
              connected to their input fields.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 "> Validation error handling has been updated so that error messages are now associated
              with the respective fields and are announced by screen readers.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d177388e1547 ">Remote Engagement</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">During a Twilio Remote Engagement video call on mobile, participant views didn't use
              the full screen, causing join buttons and call controls to appear offscreen.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">Updated the mobile participant video view to occupy the full screen so all call
              controls stay visible and accessible.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">The mobile participant view in Twilio Remote Engagement displayed large empty side
              margins, reducing usable viewing area for call content.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">The mobile participant view layout has been adjusted to use the entire available
              screen width while keeping call controls accessible.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">Opening a Remote Engagement session on mobile Safari cropped the signature capture
              area and More Info options, making them inaccessible.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">On the mobile, Safari now renders the signature capture area and More Info options in
              full view during Remote Engagement sessions.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">When ending a Remote Engagement session in Spanish, the confirmation dialog and End
              Session button appeared in English.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">The End Remote Engagement confirmation dialog and button now displays text in the
              user's configured language.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">The Start Remote Engagement button appeared on Microsoft Teams visits launching a
              non-functional video screen. Remote Engagement video calls are strictly supported for Twilio
              visits.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">The Start Remote Engagement button now appears only for Twilio video visits and
              remains hidden for Microsoft Teams visits.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d177388e1547 ">Sample Inventory Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">Field reps couldn't submit an inventory count assessment when the actual stock count
              was zero.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">The submission validation has been updated so that field reps can successfully submit
              inventory count assessments with zero stock.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">Safeguards that prevent duplicate inventory count submissions weren't scoped to the
              record owner and location, causing valid submissions to be blocked.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">Duplicate submission safeguards now evaluate owner and location criteria, preventing
              valid inventory count submissions from being blocked.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1547 ">Store Check</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">Opening the web calendar while a Store Check visit was in progress returned an error
              and prevented the calendar from loading.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">The web calendar now loads correctly when a Store Check visit is in progress.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d177388e1547 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">Editing a visit failed to set the Visit record type from the configured Account Visit
              record type mapping, even though the mapping worked fine when creating a visit.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">The Visit Engagement form now applies Account Visit record type mappings consistently
              when editing visits or changing accounts.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1550 ">The Status field on the visit creation screen remained editable and showed
              unauthorized values despite being configured as read-only.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177388e1553 ">The visit creation screen now enforces read-only configurations on the Status field
              and automatically sets the default values.</td>

          </tr>
        </tbody>
      </table>

## Version 264.1.0.0

This patch contains fixes to ensure that the Life Sciences Clouds for Customer Engagement features work correctly.

  
| Feature | Issue | Description |
| --- | --- | --- |
| General | When adding subjects to an event, the system-generated filter excluded active subjects with blank start or end dates, preventing valid subjects from appearing in search results. | The subject search now includes active subjects whose applicable date range overlaps with the event, including subjects with a blank start or end date. |