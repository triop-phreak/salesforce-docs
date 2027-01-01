---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 932b5cbd960ee812c360981c5f519c89e3550ec36768997afcba34384228b19c
title: Location Fields for Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_locations_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_locations_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4795403ddf39df91ba3c5b30a55b78b771ec70bcf6251dc75abee58614ebf50
description: Locations, addresses, and associated locations have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.
products:
  - Field Service
release: "264"
---
# Location Fields for Field Service

Locations, addresses, and associated locations have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## Location

Locations in field service can be associated with products items to track inventory stored at the location. They have the following fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92804e78">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92804e81">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e78 ">Close Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e81 ">Date the location closed or went out of service.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e78 ">Construction End Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e81 ">Date construction ended at the location.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e78 ">Construction Start Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e81 ">Date construction began at the location.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e78 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e81 ">A brief description of the location.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e78 ">Driving Directions</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e81 ">Directions to the location.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e78 ">Inventory Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e81 ">
              <p>Indicates whether the location stores parts.</p>
              <p style="margin-bottom:0;">This field must be selected if you want
                to associate the location with product items.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e78 ">Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e81 ">The <a href="https://help.salesforce.com/s/articleView?id=service.fs_location_tracking.htm&amp;release=264.0.0&amp;type=5" title="Set up data integration rules to ensure that service resource travel time is accurately calculated.">geographic</a> location.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e78 ">Location Level</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e81 ">The location’s position in a location hierarchy. If the location has no parent or
              child locations, its level is 1. Locations that belong to a hierarchy have a level of 1 for
              the root location, 2 for the child locations of the root location, 3 for their children, and
              so forth.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e78 ">Location Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e81 ">Location name. For example, Service Van #4.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e78 ">Location Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e81 ">
              <p>Picklist of location types, which can be customized. By default, no value is selected.
                The available values are:</p>
              <ul>
                <li>Warehouse</li>
                <li>Site</li>
                <li>Van</li>
                <li>Plant</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e78 ">Mobile Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e81 ">Indicates whether the location moves. For example, a truck or tool box.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e78 ">Open Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e81 ">Date the location opened or came into service.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e78 ">Owner Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e81 ">The location’s owner or driver.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e78 ">Parent Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e81 ">The location’s parent location. For example, if vans are stored at a warehouse when
              not in service, the warehouse is the parent location.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e78 ">Possession Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e81 ">The date the location was purchased.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e78 ">Remodel End Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e81 ">Date remodel construction ended at the location.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e78 ">Remodel Start Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e81 ">Date remodel construction ended at the location.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e78 ">Root Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e81 ">(Read Only) The top-level location in the location’s hierarchy.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e78 ">Time Zone</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e81 ">Picklist of available time zones.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e78 ">Vistor Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e81 ">Lookup to an account’s or client’s address.</td>

          </tr>
        </tbody>
      </table>

## Address

Addresses are mailing, billing, or home addresses, typically associated with a location. They have the following fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92804e313">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92804e316">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e313 ">Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e316 ">Name for the address.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e313 ">Address Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e316 ">
              <p>Picklist of address types. The values are:</p>
              <ul>
                <li>Mailing</li>
                <li>Shipping</li>
                <li>Billing</li>
                <li>Home</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e313 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e316 ">A brief description of the address.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e313 ">Driving Directions</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e316 ">Directions to the address.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e313 ">Location Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e316 ">
              <p>The type of location associated with the address. The values are:</p>
              <ul>
                <li>Warehouse (default)</li>
                <li>Site</li>
                <li>Van</li>
                <li>Plant</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e313 ">Parent</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e316 ">A lookup field to the parent location .</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e313 ">Time Zone</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e316 ">Picklist of available time zones.</td>

          </tr>
        </tbody>
      </table>

## Associated Location

Associated locations represent a relationship between an account and a location. Multiple accounts can be associated with a location; for example, a shopping mall location might be related to several accounts. They have the following fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92804e429">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92804e432">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e429 ">Account Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e432 ">The account associated with the location.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e429 ">Active From</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e432 ">Date and time the location starts being associated with the account.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e429 ">Active To</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e432 ">Date and time when the location is no longer associated with the account.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e429 ">Associated Location Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e432 ">(Read Only) Auto-generated number for the association.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e429 ">Location Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e432 ">A lookup field to the associated location.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e429 ">Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92804e432 ">
              <p>Picklist of address types. The values are:</p>
              <ul>
                <li>Bill To</li>
                <li>Ship To</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Create Inventory Locations for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_create_locations.htm&release=264.0.0&type=5 "Locations are places, like warehouses, customer sites, or work vehicles, where inventory is stored for a field service operation. Create locations so you can track the items stored there and restock when necessary.")