---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed355624590e6ab19ee789cd0676e44838bf874291665fb70fbd9c31f4c90969
title: Event Tracking Data for Cards Framework (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_event_tracking_data_for_cards_framework.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_event_tracking_data_for_cards_framework.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6675c0aa3bd4b0b19b2491ad681f72e312f384f4c69d2233bbb07659ab0049f
description: For the managed package runtime, for the Cards Framework, events tracked are OmniAnalytics Card Events, initTracking, initCardFramework, initLayout, selectCard, performAction, trackField, and Resolution.
products:
  - Omnistudio
release: "264"
---
# Event Tracking Data for Cards Framework (Managed Package)

For the managed package runtime, for the Cards Framework, events tracked are OmniAnalytics Card Events, initTracking, initCardFramework, initLayout, selectCard, performAction, trackField, and Resolution.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The following data is logged for all Card events:

- Salesforce Session Token
- Vlocity Interaction Token
- User ID
- Timestamp

The following table lists events and event-specific data logged for user interaction with the Cards Framework:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57689e78">
            <p style="margin-bottom:0;">Event</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57689e84">
            <p style="margin-bottom:0;">Data Tracked</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d57689e78 ">
            <p style="margin-bottom:0;">OmniAnalytics Card Events</p>
          </td>

          <td data-label="Data Tracked" class="slds-cell-wrap" style="vertical-align:top;" headers="d57689e84 ">
            <ul>
              <li>
                <p>Action Container Id</p>
              </li>

              <li>
                <p>Component State</p>
              </li>

              <li>
                <p>Data Fetch Duration</p>
              </li>

              <li>
                <p>Data Request Start Time</p>
              </li>

              <li>
                <p>Data Request End Time</p>
              </li>

              <li>
                <p>Instance Identifier</p>
              </li>

              <li>
                <p>Load Duration</p>
              </li>

              <li>
                <p>Ready Time</p>
              </li>

              <li>
                <p>Request URL</p>
              </li>

              <li>
                <p>Tracking Group</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d57689e78 ">
            <p style="margin-bottom:0;">initTracking</p>
          </td>

          <td data-label="Data Tracked" class="slds-cell-wrap" style="vertical-align:top;" headers="d57689e84 ">
            <p style="margin-bottom:0;">Context ID</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d57689e78 ">
            <p style="margin-bottom:0;">initCardFramework</p>
          </td>

          <td data-label="Data Tracked" class="slds-cell-wrap" style="vertical-align:top;" headers="d57689e84 ">
            <p style="margin-bottom:0;">Context ID</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d57689e78 ">
            <p style="margin-bottom:0;">initLayout</p>
          </td>

          <td data-label="Data Tracked" class="slds-cell-wrap" style="vertical-align:top;" headers="d57689e84 ">
            <ul>
              <li>
                <p>Card Name</p>
              </li>

              <li>
                <p>Context ID</p>
              </li>

              <li>
                <p>Layout Info</p>
              </li>

              <li>
                <p>Layout Name</p>
              </li>

              <li>
                <p>Layout Version</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d57689e78 ">
            <p style="margin-bottom:0;">selectCard</p>
          </td>

          <td data-label="Data Tracked" class="slds-cell-wrap" style="vertical-align:top;" headers="d57689e84 ">
            <ul>
              <li>
                <p>ID</p>
              </li>

              <li>
                <p>Interaction Topic ID</p>
              </li>

              <li>
                <p>Name</p>
              </li>

              <li>
                <p>Policyholder</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d57689e78 ">
            <p style="margin-bottom:0;">performAction</p>
          </td>

          <td data-label="Data Tracked" class="slds-cell-wrap" style="vertical-align:top;" headers="d57689e84 ">
            <ul>
              <li>
                <p>Context ID</p>
              </li>

              <li>
                <p>ID</p>
              </li>

              <li>
                <p>Interaction ID</p>
              </li>

              <li>
                <p>Role</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d57689e78 ">
            <p style="margin-bottom:0;">trackField</p>
          </td>

          <td data-label="Data Tracked" class="slds-cell-wrap" style="vertical-align:top;" headers="d57689e84 ">
            <ul>
              <li>
                <p>ElapsedTime</p>
              </li>

              <li>
                <p>EntityLabel</p>
              </li>

              <li>
                <p>EntityName</p>
              </li>

              <li>
                <p>Field Value</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d57689e78 ">
            <p>Resolution</p>
            <p style="margin-bottom:0;">(End tracking)</p>
          </td>

          <td data-label="Data Tracked" class="slds-cell-wrap" style="vertical-align:top;" headers="d57689e84 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
      </tbody>
    </table>