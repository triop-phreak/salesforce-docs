---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8bb330129c85b2f0f757414d0b2cddb890d4722d35c5fc44a4c0194d08c6124
title: Data Integration Rules for Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_data_integration_rules_for_salesforce_scheduler.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_data_integration_rules_for_salesforce_scheduler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9e67c0de328e8ba8f95658911a732b86354da95341474faccb57a10418ea2e6
description: See how Salesforce Scheduler uses data integration rules to populate and update geolocation data.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Data Integration Rules for Salesforce Scheduler

See how Salesforce Scheduler uses data integration rules to populate and update geolocation data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

When you add an address to certain types of records, data integration rules use Google Maps API to calculate the address's geolocation data: latitude, longitude, and location accuracy. You can reference this data, which is visible only in the API, in custom Salesforce Scheduler apps.

The geolocation data feature, known as geocoding, is enabled for these objects:

- Service appointments. Uses the Geocodes for Service Appointment Address data integration rule.
- Service territories. Uses the Geocodes for Service Territory Address data integration rule.
- Resource absences. Uses the Geocodes for Resource Absence Address data integration rule.
- Service territory members. Uses the Geocodes for Service Territory Member Address data integration rule.

Data integration rules generate values for these fields:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22156e89">Field Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22156e92">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22156e89 ">Latitude</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22156e92 ">The latitude of the street address.</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22156e89 ">Longitude</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22156e92 ">The longitude of the street address.</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22156e89 ">GeocodeAccuracy</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22156e92 ">
            <p>The accuracy of the latitude and longitude. Supported values— listed in
              order from most to least accurate—are:</p>
            <ul>
              <li>Address: The building</li>
              <li>NearAddress: A point near the address</li>
              <li>Block: Midway point of the block</li>
              <li>Street: Midway point of the street</li>
              <li>ExtendedZip: Center of the extended ZIP code area</li>
              <li>Zip: Center of the ZIP code area</li>
              <li>Neighborhood: Center of the neighborhood</li>
              <li>City: Center of the city</li>
              <li>County: Center of the county</li>
              <li>State: Center of the state</li>
              <li>Unknown: No match found for the address (for instance, the address is
                invalid)</li>
            </ul>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note

As Google Maps is restricted in China, Salesforce features that depend on Google Maps don’t work in China. To minimize errors and customize access for users in China, see [Disable Google Maps-based Field Service features for China users](https://help.salesforce.com/s/articleView?id=000268458&type=1&language=en_US).

## Keep Geocoding Data Current

Salesforce uses data integration rules to refresh fields when:

- A record is created or updated.
- A record type's data integration rule is activated.

Data integration rules run asynchronously and take time to process. The processing time depends on the number of records that are being updated.

To check the status of a record’s geocoding data, select **Check for New Data** from the record's Actions menu. The status shows:

- The time when the record’s geocoding data was last refreshed.
- The record’s geocoding status. When the geocoding data is up to date, the In Sync status appears.
- An Update button that lets you manually refresh the data.

## Opt Out of Geocoding

If you’re using another geocoding service, you can opt out of Salesforce geocoding by deactivating the data integration rule of that object.