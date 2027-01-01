---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dba7f149cbaacae07c6266e2f43e39c444df736caadd8055197513b0d1b1f3ef
title: Patch Releases Spring `26
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_mobile_patch_releases_spring_26.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_mobile_patch_releases_spring_26.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f411af8910eb53da25d8f4534524b48b30dc657781f2aaf76b177b646b382fb
description: We release patches periodically. Check back here for information on each Winter `26 patch release for the Life Sciences Cloud mobile app.
products:
  - Life Sciences
release: "264"
---
# Patch Releases Spring \`26

We release patches periodically. Check back here for information on each Winter \`26 patch release for the Life Sciences Cloud mobile app.

## Version 260.7.0

This patch contains fixes to ensure that the Life Sciences Cloud mobile app features work correctly.

  
| Feature | Issue | Description |
| --- | --- | --- |
| General | Lightning Web Components using platformResourceLoader to load static resources failed with an error after upgrading the Life Sciences Cloud Mobile App. | Static resources now load consistently in LMR components. |

## Version 260.6.0

This patch contains fixes to ensure that the Life Sciences Cloud mobile app features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55006e97">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55006e100">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55006e103">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d55006e97 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e100 ">When the list view filter uses a value from a lookup field, it doesn’t return records
              even when matching records exist.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e103 ">The list view filter evaluation logic has been fixed to correctly apply conditions
              referencing related lookup fields, and the list view now returns the appropriate matching
              records.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e100 ">On a Visit Engagement page, Channel picklist values weren't filtered based on the
              selected record type. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e103 ">The issue is fixed, and picklist values are now correctly filtered.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e100 ">When a sample limit template with warning mode was applied, incorrect warning message
              texts were displayed when the quantity exceeded the limit.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e103 ">The issue is fixed, and the correct message texts are displayed.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e97 ">Activity Plan</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e100 ">The Activity Plan home page component only displays the Activity Plans by Products
              component on the iPad.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e103 ">The Activity Plan homepage has been enhanced to display a new Activity Plan Progress
              component in addition to the older Activity Plan By Product component.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e97 ">Data Change Request</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e100 ">Data Change Request (DCR) inserts were failing due to field-level permission checks on
              fields like operationType and dataChangeInformation, even when the fields weren't
              modified.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e103 ">The issue is fixed by removing unnecessary internal permission checks during DCR
              creation to ensure DCR records are created successfully.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d55006e97 ">Advanced Search</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e100 ">The Name field was missing on the Advanced Search window for HCO accounts, despite
              being correctly configured in the fieldset.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e103 ">Updated the record type resolution logic to ensure HCO accounts correctly map to their
              specific record types, ensuring the Name field renders as expected in the Advanced Search
              window.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e100 ">HCP-related fields were not appearing in Advanced Search results, even though they
              were correctly displayed and functional during online searches.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e103 ">The issue is fixed by aligning the Advanced Search field mapping with the online
              search configuration. This ensures that HCP-related fields are properly retrieved and
              rendered in the Advanced Search results.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e100 ">The dependent picklist shows the wrong states for a country when multiple states share
              the same value code component.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e103 ">The issue is fixed by updating the component to filter state values using a unique
              identifier or a composite key (Country Code + State Code). This ensures the picklist
              correctly isolates states by their specific parent country, preventing overlapping or
              incorrect values from appearing in the UI.</td>

          </tr>
        </tbody>
      </table>

## Version 260.4.0

This patch contains fixes to ensure that the Life Sciences Cloud mobile app features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55006e221">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55006e224">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55006e227">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d55006e221 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e224 ">When saving a visit with a product that has no State Distributor License (SDL)
              category, the visit fails to save if the selected address doesn’t have a valid SDL
              license.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e227 ">The SDL validation logic is changed so that it no longer triggers for products without
              a State Distributor License (SDL) category, and the visit is now successfully saved.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e224 ">Because newer versions of the mobile app required expenses to be linked to a valid
              expense report, expenses couldn't be created or edited until they were linked to expense
              reports.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e227 ">Expense Report is no longer a required field for expenses so you can create and edit
              expense entries without having to select an expense report.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e221 ">Lists and Filters</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e224 ">In the mobile app, certain list view filter conditions return no records even though
              matching records appear on web.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e227 ">Fixed the list view filter conditions in the mobile app to ensure results are
              consistent with the web.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e221 ">Inquiry</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e224 ">The Inquiry action wasn’t rendering on the Home page due to a naming discrepancy
              between the web and the mobile app configuration.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e227 ">Resolved the naming conflict and the Inquiry action is now visible on the Home page as
              expected.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e221 ">Presentations</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e224 ">When adding new pages to a custom presentation in the mobile app, tapping the + icon
              didn’t add the selected page as expected. Instead, users had to tap the page thumbnail
              directly to add it, resulting in an inconsistent user experience.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e227 ">Users can now tap the + icon to add a page to a custom presentation, ensuring the
              behavior aligns with user expectations and provides a more intuitive, consistent
              experience.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e221 ">Intelligent Content</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e224 ">When reordering pages in a presentation, the page numbering did not update correctly.
              This could result in incorrect or duplicate page numbers being displayed.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e227 ">Page numbers update automatically and accurately when pages are reordered. Users see
              the correct sequence reflected immediately, ensuring a smooth and reliable presentation
              experience.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e221 ">General</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e224 ">The Account Name field isn’t populated correctly in the Life Sciences Cloud mobile app
              when the Account Field to Display setting in Admin Console uses a custom formula
              field.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e227 ">The Account Name field now reflects the correct value from the custom formula.</td>

          </tr>
        </tbody>
      </table>

## Version 260.2.1

This patch contains fixes to ensure that the Life Sciences Cloud mobile app features work correctly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55006e342">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55006e345">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55006e348">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d55006e342 ">Visit Management</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e345 ">A deeplink with lightning/o/OBJECT_NAME/list format was not redirecting to the object
              list view.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e348 ">A deeplink with lightning/o/OBJECT_NAME/list format now redirects to the object list
              view.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e345 ">The field for entering the Document ID in the pop-up isn’t visible on the Visit
              Engagement page.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e348 ">The issue has been corrected, and the field for entering the Document ID is
              visible.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e345 ">No records are displayed when using special date strings like TODAY and THIS_WEEK in
              the list view filters.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e348 ">The issue is corrected, and special date strings now return the correct
              results.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e345 ">The Visit Information section of the Attendee Visit Engagement page was
              editable.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e348 ">The Visit Information section is now editable only on the parent Visit Engagement page
              and read-only in the Attendee Visit Engagement page. </td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e345 ">The text field for entering the Submit Delay Reason on a pop-up screen isn’t visible
              on the Visit Engagement page on mobile.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e348 ">The issue is corrected, and the Submit Delay Reason field is now visible.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e345 ">Multi-select picklists for Product Discussions on the Visit Engagement page weren't
              supported in the mobile app.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e348 ">The multi-select picklist field type is now displayed correctly in the Product
              Discussions section of the Visit Engagement page.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e345 ">While capturing a signature, the mobile app appeared unresponsive, even though it was
              still processing the capture.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e348 ">A spinner now displays when the app is capturing a signature.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e345 ">Product messages weren't displayed by message groups even when message groups were set
              for the messages.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e348 ">The issue has been fixed, and product messages are now displayed by message groups
              when those are set for messages.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e342 ">General</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e345 ">Mobile sync fails when users enable the Related Record Retrieve checkbox because the
              mobile client queries the Name field for related records, but some related objects don’t
              have a Name field, causing a sync failure. </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e348 ">To enable sync to complete successfully, deselect the Related Record Retrieve checkbox
              to prevent the mobile client from adding Name fields for related objects. </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d55006e342 ">Planner</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e345 ">The Calendar was taking too long to load when the accounts had too many visit
              events.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e348 ">Optimized the main database query to include child visit counts, eliminating the need
              for additional queries and significantly improving calendar load times.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e345 ">The Calendar crashes frequently, especially while loading, scrolling, and during
              drag-and-drop scheduling.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e348 ">Fixed the underlying issues to prevent Calendar from crashing.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e342 ">Inquiry</td>

            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e345 ">The Recently Viewed related list on the Activity Plan and Inquiry objects displayed
              inconsistently between the web and iPad interfaces. On the web, it showed only a few
              records, while on the iPad, it correctly displayed all recently viewed records for the same
              user.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55006e348 ">
              <p style="margin-bottom:0;">The Recently Viewed related list now displays items consistently across both web and iPad
                interfaces for Activity Plan and Inquiry objects.</p>
            </td>

          </tr>
        </tbody>
      </table>