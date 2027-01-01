---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad87b7e218aa17746aefb8ab6e5848e6529c8e3655e026cb86e81c0a5c7b1fe5
title: Known Issues in Click Field Service Edge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fse_known_issues.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fse_known_issues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3b04953566c90bfea877379645a698afb60178c815014c0feb81acd3c1bff80
description: This page describes unresolved issues in the Service Edge system, as of the latest release. When an issue is resolved, it’s removed from the Known Issues table and added to the Resolved Issues table in the What’s New page of the specific release.
products:
  - Field Service
release: "264"
---
# Known Issues in Click Field Service Edge

This page describes unresolved issues in the Service Edge system, as of the latest release. When an issue is resolved, it’s removed from the Known Issues table and added to the Resolved Issues table in the What’s New page of the specific release.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20.166666666666664%">
          <col style="width:63.16666666666667%">
          <col style="width:16.666666666666664%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1742e43">ID (Internal)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1742e46">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1742e49">Region</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">285470</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): When the ExecuteMultipleOperations API is triggered with
              approximately 100 sub-requests, the operation exceeds the timeout threshold.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">275302</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Documentation: The Max Standard Properties per Collection for the String (4000)
              UDP type should be 5 instead of 6.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">263659</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: When loading objects and sorting the Duration column, objects are not
              loaded in the centralized log view.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">275520</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): In rare cases, iOS users are logged out of the ClickMobile
              Touch app.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">275549</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): The Barcode Scanning function doesn't always return a correct
              value on Samsung Galaxy S9 Tab.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">274818</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: When a user reviews the Incoming Message log, they may encounter an
              internal server error due to an Index Out of Range limit.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">259555</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">
              <p>Mobile: When uploading a log file from ClickMobile Touch with a template that does not
                contain the attachment schema (such as default Supervisor template) the attachment object
                creation fails. </p>
              <p style="margin-bottom:0;">Workaround: Add the attachment Business View (BV) to the template with
                its properties, without loading criteria, or add the Schedule view that contains an
                embedded attachment multivalue.</p>
            </td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">259780</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Documentation: The IndexedDB component is used instead of the CreateCustomGenericTable
              function. This section isn't updated: FSE Integration and Developer Guide &gt; Developing with
              the Service Edge APIs &gt; Development &gt; ClickMobile Object Model Reference &gt;
              W6.ClickMobile.Web.AddIns.ClientServices Namespace (Touch) &gt; IW6CMControllerServices
              Interface (Touch)</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">267570</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: getCandidates doesn't calculate travel time between the new task and tasks
              scheduled in the future (after "Now"). Instead, it considers tasks scheduled in the past
              (before "Now") to calculate travel time to the new task.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">267686</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile: When rescheduling an appointment, if the reschedule operation fails, you would
              expect to see the original appointment status, but instead you see a generic Open status
              value.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">259501</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Documentation: When a JSON request is sent, the key parameter must have a value of -1.
              This section isn't updated: FSE Integration and Developer Guide &gt; Developing with the
              Service Edge APIs &gt; Development &gt; Developing with the REST API &gt; JSON Syntax Used in REST
              Methods</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">244989</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Windows 10): When connecting via SSO the Windows 10 browser continues to run
              in the background.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">255708</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: When loading the date picker, an error message is displayed in the browser
              console.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">223123</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile: Updating the loading criteria in the Mobility Studio takes a long
              time.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">235909</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: Updating the Admin Settings template fails if there’s a very large number of
              UserSettings.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">245616</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): Copying to the clipboard isn't supported in the ClickMobile app on
              Windows 10.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">156349</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: When searching for domains in the Alert Center, Select/Deselect All affects
              all domains not just the filtered domains.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">230754</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: Can’t upload attachments to S3 if the file name isn’t in the Latin
              alphabet.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">244270</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: If an outgoing message in JSON format includes a string with a new line the
              message is displayed with "\n" instead of a new line.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">239194</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Native): When switching between SSO users, the login process fails with a
              "User credentials mismatch" error.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">192452</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: After applying a filter to the Gantt and disabling it, the order of the
              resources on the Resource list is messed up.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">214456</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: In the Online Localization tool, "Rule" appears as a localizable dictionary
              item.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">221800</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile: Windows app performance issues (slow loading of the smart dictionary, hand
              pointer lost after multiple interactions).</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">214472</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile: Windows app performance issues when opening forms.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">174838</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: Sometimes the option to add a crew doesn’t work.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">202400</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: GetCalendarIntervals REST API request doesn’t return Shift
              Intervals.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">135268</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): iOS 13.1.x Power Map tile issue when zooming in and out of the
              map.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">135536</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: The duration of multiday tasks isn’t recalculated when an overlapping
              nonavailability is updated.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">118934</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Android): Location service - user coordinates aren’t accurate enough.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">94865</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Analytics: Analytics isn’t loaded using the IE browser. Security issue with
              IEFrame.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">140726</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Analytics: Exporting a table widget to Excel doesn’t work.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">192024</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Analytics: Not all scheduled emails with PDF analytics reports were sent.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">91634</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Analytics: Wrong formula for Planned vs Actual Duration dashboard.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">86444</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Calendar: The Calendar tab is displayed the first time the form is opened.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">160333</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">CEM: Missing slots when a customer tries to change an appointment if the Capacity
              Limit Rule is selected.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">161412</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Documentation: Metadata files aren’t available for download from the Field Service
              documentation.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">161425</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Documentation: When deleting all NA recurrences but one from an NA series for a single
              resource, even though there’s no recurrence, the recurrence icon remains.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">124900</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Logic: Fill-In Task Selection agent doesn’t update all the tasks.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">135422</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Logic: Tasks are sometimes unscheduled even if the "Never Unschedule Task" option is
              selected in the Scheduling Stage workflow.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">50326</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Login: When using SSO, logout isn’t properly performed in a web browser and in
              PhoneGap.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">122220</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Lunch Breaks: Lunch breaks are calculated incorrectly in overnight shifts when a lunch
              break is defined for midnight or later.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">38008</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile: In ClickMobile, there’s no Push notification when removing an assignment from
              the engineer horizon.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">NA Sandbox</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">104922</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile: In PGV2 Android, the login screen flickers on logout.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">65953</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile: In the iOS app, the push notification is received for a property that wasn’t
              configured in the Task form.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">103140</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile: In the Timesheet app, an error is shown when trying to add the CrewAllocation
              view from the toolbox</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">106653</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile: It’s only possible to upload image files using a third party. Uploading any
              other file type isn’t possible (waiting for a camera plugin fix).</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">98388</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile: Lunch break isn’t updated in the ClickMobile Touch when a task is moved in the
              Schedule for that time.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">174935</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile: Postpone lunch break in case of delay updates isn’t supported.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">93848</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile: Setting the "offline mode" no longer works in Chrome after logout.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">93109</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile: The client generates GetSchedule and GetGenericObject requests on each
              refresh, while it shouldn’t.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">105398</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile: Timesheet Timezone - When the submitted activity is shifted to another time
              zone, the activity totals in the original timezone aren’t refreshed.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">150250</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile: Unexpected error in Centralized Log.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">174373</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile: When defining a multivalue field as a loading criterion, only the first value
              updates events.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">91175</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile: When dragging the scroll bar to the bottom of the page using a mouse or a
              cursor, it auto-collapses the dropdown and the user isn’t able to select the item.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">174121</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile: When opening the Self-Scheduling app before the Power Map view, the window
              with the markers isn’t displayed.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">191975</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile: When selecting an item in a combo box, the tab view is "swiped" automatically
              to the next tab.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">122244</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Android): Changes from the server/another client that affect items in a
              Multivalue/One2One list aren’t reflected in the list if it’s open.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">PODEV AWS</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">158970</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Android): ClickMobile is unable to access the local camera when using the Open
              Camera app.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">133188</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Android): In "Current time for debug" mode, when you select a date, the
              calendar UI still marks the current day in blue instead of black.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">121436</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Android): On devices with Oxygen operating system (One plus 6T and above)
              there’s no "Use password" option and the user must use biometric authentication.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">PODEV AWS</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">127969</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Android): Quick Status Change doesn’t use the Display property- the status
              names aren’t localized.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">95785</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Android): User A uploads a file while being offline and logs out. When user B
              logs in, the attachment upload resumes. Upload resume should be per user.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">101845</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Android): When changing between tenants, sometimes you can’t upload an
              attachment.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">133756</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Android): When double-tapping the text of a multivalue object in a selection
              list, the object is added to the list twice.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">140036</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (iOS): Activity report - #Engineer_SO - custom view is being ignored.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">99833</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (iOS): The change Status header is too narrow when the device is
              rotated.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">112243</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (iOS): Mobile Log Activation request is received only when the user is logged
              in.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">101315</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (iOS): The 3D touch display is too large when the device is rotated.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">133359</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (iOS): The date doesn’t refresh after midnight. The list view shows the data of
              the previous day.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">101032</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (iOS): The descriptions in the Task List display up to 4 lines instead of
              5.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">128614</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (iOS): When a property is a Key/Foreign Key/Dictionary on the third level, it
              won’t be displayed when defining the title and short description for a task in the Task List
              business view.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">133775</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (iOS): When changing the orientation of the screen several times and the
              attachment description is very long, sometimes the text isn’t clear.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">103270</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (iOS): When connected to WiFi with no access to the web, the user isn’t
              notified about this issue and can’t log in.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">128616</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (iOS): When modifying a value in a multivalue or single value form (within a
              selection list in a form), the change is displayed after closing and reopening the
              form.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">99182</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (iOS): When pressing a notification, the Task form doesn’t open.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">109267</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): The active attribute of Form Validator in Mobility Studio can only be
              set to True/False.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">127907</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): Activities are only validated in relation to the previous
              activity.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">191591</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): After updating a crew allocation, some existing crew allocation items
              disappear from the view.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">153150</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): A relocated resource’s lunch break exceptions (updates) aren’t
              displayed on the device.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">161090</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): An asset shared by two different mobile users isn’t synced on
              Update.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">117389</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): Double-clicking a list item, opens the form with the focus not in the
              correct place.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">117319</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): Dropdown lists in the Win 10 app close when moving the scrollbar using
              a mouse.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">120185</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): The resource isn’t shown on the map even though coordinates are sent
              by legacy integration (SXP and SOAP).</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">124325</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): Fields from Linked objects can’t be part of the description of the
              parent object (as was supported in Embedded objects).</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">109972</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): In Crew Allocation, crew members don’t appear when the crew includes
              different engineer districts.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">152388</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): In the Employee view of the Supervisor app, sometimes the progress bar
              isn’t shown on the engineers’ cards in the correct color until you refresh the view.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">149485</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): In some cases, child dictionary items aren’t showing values when the
              form is opened the second time.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">110611</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): In the Daily view of the Crew Allocation, if a leader is changed, the
              view doesn’t update automatically.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">152382</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): In the Timesheet app, the Activity widget displays duplicate values
              after updating items from the Activity_SO Dictionary.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">122930</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): iOS - When scrolling down a form, the top panel disappears instead of
              being fixed.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">109462</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): Notification text includes ‘?’ characters instead of special
              characters.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">155849</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): On iOS, can’t open an attachment if the file extension is capitalized
              (JPG).</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">160303</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): On iOS, the Help from the app settings doesn’t open.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">157995</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): On Windows, the scrollbar is not working as expected.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">152491</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): Popup dialogs for Camera and Signature are opened in the wrong size
              (too small).</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">131172</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): Push notification shows only an update message for assignments in the
              Schedule view.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">117392</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): The Touch functionality is less sensitive on iOS devices than on
              Android devices.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">118918</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): Timesheet - when moving from a template without the app to a template
              with the app, the app, and its settings don’t load.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">144360</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): Updating the default English resource file doesn’t affect the
              client.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">139044</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): Users appear offline when they’re online with full
              connection/network.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">136936</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Mobile (Touch): When changing the status in an inner form twice while the form is
              open, the form won’t be displayed as expected.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">84369</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">New SSO: Override Tenant should take into account the New SSO data.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">174977</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">PDF report: Error 504 is displayed for less than 1 second and then the clear message
              is displayed.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">173720</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: After Upgrading to Angular 1.8, when selecting text in a view the form
              automatically opens.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">148690</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: Creating a crew from the Crew view initially opens the Resource
              form.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">202400</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: GetCalendarIntervals REST API request doesn’t return Shift
              Intervals.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">123133</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: The Import tool fails to create users in bulk.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">192281</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: In a localized Service Edge, when selecting iron rules for a role,
              out-of-the-box iron rules aren’t displayed.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">95840</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: Internal Server error 500 when sending GetAppointments with
              key=’-1’.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">139671</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: Outgoing Messages aren’t triggered when updating a multivalue via
              ClickMobile.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">121427</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: Outgoing messages don’t support time zones in JSON format.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">161056</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: Password expiration message shouldn’t be displayed to SSO users.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">158670</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: Sometimes, when changing the selection of the domains in the Alerts Center
              and clicking Apply, the changes aren’t saved.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">174838</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: Sometimes the option to add a crew doesn’t work.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">153335</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: Sometimes the option to delete/edit the series (and not only a single
              allocation) in recurrent crew allocations isn’t available.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">155295</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: Sometimes when opening a form with a pagination of 10 Records per Page, some
              of the items are missing.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">152907</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: Sorting a column in a view with a Boolean property doesn’t properly sort a
              false value that represents null values.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">159384</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: Task form display in German is distorted.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">149913</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: The General Settings page of Service Edge Setup doesn’t display the number
              of available field resources.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">150550</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: The user can set a password with 8 characters even though Password Hardening
              is switched on.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">192123</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: Unable to download large manual backup files.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">157087</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: When changing the FTP user password to a password that was already used, the
              wrong error message is displayed.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">120079</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: When creating a new non-active user, the user’s login to Service Edge isn’t
              disabled.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">150417</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: When creating a user, the locale, although selected in the UI, isn’t
              automatically derived from the selected language.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">155134</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Platform: When sharing a dashboard in Analytics, some of the users in the shared
              groups are missing.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">109382</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Rule: In the Extended Time Dependency rule, keywords aren’t filled in.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">161098</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: All Task Completion PDF creation processes are aborted for the tenant, after
              trying to process a task containing too many attachments.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">161184</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: A Task Completion PDF report generated manually isn’t displayed in the
              window when the attachment size is larger than 2.3 MB(approximately).</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">138259</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: If a language file isn’t found, the Resource menu doesn’t open.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">155846</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: If the domain includes a region that doesn’t include districts, the domain
              sorting is only performed up to the empty region.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">173560</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: If the Predictive Travel value isn’t yet available in the cache and the
              Street-Level Routing (SLR) value is used, the Gap rule might seem to be violated for the
              first or last assignment on the Gantt.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">157181</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: In Accessibility mode, Clear Clipboard in the Clipboard tab and Clear All in
              the domain selection aren’t displayed in black.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">150219</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: In some cases, when scheduling a task after an NA that includes a resource
              and a crew, the task isn’t scheduled correctly in the Gantt.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">143066</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: In Territory Planning, if the scroll bar is located at the bottom of the
              Manage Resources for ‘xxx’ window, the Selected date dropdown doesn’t open for the lower
              resources down the list.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">174688</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: In the Map view tooltip, sometimes the label Not Supported for skills is
              missing.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">159195</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: Optional hours intervals that start before the daily defined working hours,
              aren’t properly displayed in the Gantt.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">192604</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: Resource relocations create duplicates to existing
              nonavailabilities.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">173970</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: Skills are still displayed in the Resource Tooltip card and in the tooltip
              after the "Skills over tooltip in resource list 1.0.0" feature is toggled off.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">160363</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: The Resource List context menu action Add tasks to Clipboard doesn’t work
              properly in Monthly view.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">151253</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: Toll roads are shown in a resource’s route on the map, although they aren’t
              considered when scheduling tasks.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">158540</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: Unless the Schedule view was previously opened, the layout of the Working
              Hours window is distorted when opening after using the Online tool for Localization.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">146968</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: When duplicating a task, the coordinates aren’t copied to the duplicated
              task.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">158808</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: When editing a polygon in Territory Planning, the Address label in the popup
              is in the wrong place.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">158869</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: When relocating a resource with a daily recurring NA, multiple NAs are
              created for each day.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">157189</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: When trying to update a Territory Planning radius in the map by dragging,
              the radius isn’t updated.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">160334</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">Schedule: When updating a calendar weekly interval that starts at 00:00, two randomly
              timed intervals are created.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">104926</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">TS TZ: activity validation is bypassed by the timezone logic when the activity is
              moved to/from a submitted timesheet.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">104971</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">TS TZ feature doesn’t fully support multiple devices.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
          <tr class="">
            <td data-label="ID (Internal)" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e43 ">202420</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e46 ">When importing an SOUser object, if a user with the same UserName exists, existing
              SOUser details are overwritten.</td>

            <td data-label="Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e49 ">All</td>

          </tr>
        </tbody>
      </table>