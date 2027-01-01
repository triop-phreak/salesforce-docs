---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d21bd4d031f68d5a8307813cb559b62749e30c24dc8063b4835fe7804836beb6
title: Vlocity Intelligence Event Tracking (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_vlocity_intelligence_event_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_intelligence_event_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af7226c9fdf28fa8ad57ac5a05867ed0f9f5ca11e1b238e3ada16420d16b0356
description: For the managed package runtime, for Vlocity Intelligence, View, Accept, and Reject events are tracked.
products:
  - Omnistudio
release: "264"
---
# Vlocity Intelligence Event Tracking (Managed Package)

For the managed package runtime, for Vlocity Intelligence, View, Accept, and Reject events are tracked.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106843e48">
            <p style="margin-bottom:0;">Event</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106843e54">
            <p style="margin-bottom:0;">Data Tracked</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d106843e48 ">
            <p style="margin-bottom:0;">View</p>
          </td>

          <td data-label="Data Tracked" class="slds-cell-wrap" style="vertical-align:top;" headers="d106843e54 ">
            <ul>
              <li>
                <p>CurrentMachine: Name of the Intelligence Machine</p>
              </li>

              <li>
                <p>ResourceId: ID of resource being tracked</p>
              </li>

              <li>
                <p>AggregatedScore</p>
              </li>

              <li>
                <p>ScaledRawScore</p>
              </li>

              <li>
                <p>Ranking</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d106843e48 ">
            <p style="margin-bottom:0;">Accept</p>
          </td>

          <td data-label="Data Tracked" class="slds-cell-wrap" style="vertical-align:top;" headers="d106843e54 ">
            <ul>
              <li>
                <p>CurrentMachine: Name of the Intelligence Machine</p>
              </li>

              <li>
                <p>ResourceId: ID of resource being tracked</p>
              </li>

              <li>
                <p>AggregatedScore</p>
              </li>

              <li>
                <p>ScaledRawScore</p>
              </li>

              <li>
                <p>Ranking</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d106843e48 ">
            <p style="margin-bottom:0;">Reject</p>
          </td>

          <td data-label="Data Tracked" class="slds-cell-wrap" style="vertical-align:top;" headers="d106843e54 ">
            <ul>
              <li>
                <p>CurrentMachine: Name of the Intelligence Machine</p>
              </li>

              <li>
                <p>ResourceId: ID of resource being tracked</p>
              </li>

              <li>
                <p>AggregatedScore</p>
              </li>

              <li>
                <p>ScaledRawScore</p>
              </li>

              <li>
                <p>Ranking</p>
              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>