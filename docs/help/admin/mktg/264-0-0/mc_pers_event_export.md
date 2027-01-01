---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7b5a7c485d99d9e674e5d7f6c9e0f26ca4809a68ea942d7479975cb272a8bf2
title: Export Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_event_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_event_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6aa917f079a8f604289d07778f47c4b4a6bee03dbf63cf35e6959b8d2455e094
description: Export events (that is, user activities) and bring this data into other systems for further evaluation.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Export Events

Export events (that is, user activities) and bring this data into other systems for further evaluation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23144e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23144e38 ">To view the event stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23144e38 ">All roles</td>

          </tr>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23144e38 ">To export event data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23144e38 ">Roles with “Audiences &gt; Raw Event Data” permissions</td>

          </tr>
        </tbody>
      </table>

1. From the dataset selector above the main navigation, select **Manage Datasets**.
2. Click the export icon for the dataset with the events that you want to export.
3. On the **Export Events** window, configure parameters for the export:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:83.33333333333334%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23144e106">Item</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23144e109">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d23144e106 ">
                  <strong>Start</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23144e109 ">Enter the start and end date for the time period of the events
                  export.</td>

              </tr>
              <tr class="">
                <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d23144e106 ">
                  <strong>User Filter</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23144e109 ">
                  <p>Restrict events to specific user and account IDs using
                    the sample format:
                  </p>
                  <ul>
                    <li>userId=name@example.com</li>
                    <li>company=Cumulus </li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d23144e106 ">
                  <strong>Limit</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23144e109 ">The maximum number of exported rows. The default setting is
                  1000.</td>

              </tr>
              <tr class="">
                <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d23144e106 ">
                  <strong>Format</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23144e109 ">Select the format as CSV, JSON, or JSON Array.</td>

              </tr>
              <tr class="">
                <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d23144e106 ">
                  <strong>Separator</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23144e109 ">Choose the value separator. The default is
                  comma-separated.</td>

              </tr>
              <tr class="">
                <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d23144e106 ">
                  <strong>Quote Char</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23144e109 ">Enter a CSV quote character to enclose all fields with
                  the specified character.</td>

              </tr>
              <tr class="">
                <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d23144e106 ">
                  <strong>Fields</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23144e109 ">Enter field names if you want to include only those fields in
                  the export. If you leave this parameter blank, the export includes all
                  fields.</td>

              </tr>
              <tr class="">
                <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d23144e106 ">
                  <strong>Include Formatted Date and Time</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23144e109 ">Select whether to include the formatted date and time in addition to the epoch timestamp. If you don’t select this option, the export includes only the epoch timestamp.</td>

              </tr>
            </tbody>
          </table>
4. To start the export, click **OK**. When complete, the exported file appears in **Downloads**.