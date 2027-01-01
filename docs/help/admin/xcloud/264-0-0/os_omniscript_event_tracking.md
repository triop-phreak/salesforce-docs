---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71d000d6702e2404caaca040bdc62f43aa0a51d016c5dbc02c0e2f093527c93e
title: Omniscript Event Tracking (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniscript_event_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_event_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d5b446ec21bd8663e3fbeefe68fbfe4b0e4cea658f5f067d1996fd729281635
description: For the managed package runtime, for Omniscripts, the following events are tracked. For Outcome events, the user's SaveForLater and Cancel events are logged by default. To configure the value logged for a Done action, set its Outcome property.
products:
  - Omnistudio
release: "264"
---
# Omniscript Event Tracking (Managed Package)

For the managed package runtime, for Omniscripts, the following events are tracked. For Outcome events, the user's SaveForLater and Cancel events are logged by default. To configure the value logged for a Done action, set its Outcome property.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64063e48">
            <p style="margin-bottom:0;">Event</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64063e54">
            <p style="margin-bottom:0;">Data Tracked</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d64063e48 ">
            <p style="margin-bottom:0;">OmniAnalytics Omniscript Events</p>
          </td>

          <td data-label="Data Tracked" class="slds-cell-wrap" style="vertical-align:top;" headers="d64063e54 "><a name="os_omniscript_event_tracking__UUID-ce397b7d-2f53-9f7f-6889-ff0de7cddf05_itemizedlist-idm263192980694628"><!-- --></a>
            <ul id="os_omniscript_event_tracking__UUID-ce397b7d-2f53-9f7f-6889-ff0de7cddf05_itemizedlist-idm263192980694628">
              <li>
                <p>Action Container Id</p>
              </li>

              <li>
                <p>Action Container Type</p>
              </li>

              <li>
                <p>Action Container SubType</p>
              </li>

              <li>
                <p>Action Element Name</p>
              </li>

              <li>
                <p>Action Element Label</p>
              </li>

              <li>
                <p>Action Execution Mode</p>
              </li>

              <li>
                <p>Elapsed Time (OS Step Load and UI Action only)</p>
              </li>

              <li>
                <p>Instance Identifier</p>
              </li>

              <li>
                <p>Load Duration (not all events)</p>
              </li>

              <li>
                <p>Ready Time (not all events)</p>
              </li>

              <li>
                <p>Request URL</p>
              </li>

              <li>
                <p>Save For Later Minutes (not all events)</p>
              </li>

              <li>
                <p>Start Time (except OS Cancel and UI Action)</p>
              </li>

              <li>
                <p>Step Wait Time (not all events)</p>
              </li>

              <li>
                <p>Tracking Group</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d64063e48 ">
            <p style="margin-bottom:0;">StepActionTime</p>
          </td>

          <td data-label="Data Tracked" class="slds-cell-wrap" style="vertical-align:top;" headers="d64063e54 ">
            <ul>
              <li>
                <p>Omniscript Id: The Id of the OmniScript__c sObject containing the Omniscript definition</p>
              </li>

              <li>
                <p>Context Id: Context Id value from the Omniscript Data JSON</p>
              </li>

              <li>
                <p>Omniscript Type</p>
              </li>

              <li>
                <p>Omniscript SubType</p>
              </li>

              <li>
                <p>Language</p>
              </li>

              <li>
                <p>Element Type</p>
              </li>

              <li>
                <p>Element Name</p>
              </li>

              <li>
                <p>Element Label</p>
              </li>

              <li>
                <p>Element Step Number</p>
              </li>

              <li>
                <p>Elapsed Time</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d64063e48 ">
            <p style="margin-bottom:0;">Outcome</p>
          </td>

          <td data-label="Data Tracked" class="slds-cell-wrap" style="vertical-align:top;" headers="d64063e54 ">
            <ul>
              <li>
                <p>Elapsed Time</p>
              </li>

              <li>
                <p>Element Label</p>
              </li>

              <li>
                <p>Element Name</p>
              </li>

              <li>
                <p>Element Step Number</p>
              </li>

              <li>
                <p>Element Type</p>
              </li>

              <li>
                <p>Omniscript Context Id</p>
              </li>

              <li>
                <p>Omniscript Id</p>
              </li>

              <li>
                <p>Omniscript Language</p>
              </li>

              <li>
                <p>OmniScrip tSubType</p>
              </li>

              <li>
                <p>Omniscript Type</p>
              </li>

              <li>
                <p>Outcome: Cancel, Save, or the outcome configured for a Done action element.</p>
              </li>

              <li>
                <p>TrackingEvent: Outcome</p>
              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>