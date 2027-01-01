---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d132f841e630cdeb962850103358aaeabc610f7d1d9f1f8ad46bacd7946faf8c
title: Geocode Fields and Accuracy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/data_dot_com_clean_geocode_information_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.data_dot_com_clean_geocode_information_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd4c8e53c289c0ee307a25e1b7946bf82fd60f4a72e810224b6bb2dca7547c53
description: Geocode information identifies a location using a latitude, a longitude, and an accuracy rating. Geocode fields are available for standard addresses on accounts, contacts, and leads in Salesforce. Geocode fields aren’t visible on records, but you can view them using the Salesforce API.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Geocode Fields and Accuracy

Geocode information identifies a location using a latitude, a longitude, and an accuracy rating. Geocode fields are available for standard addresses on accounts, contacts, and leads in Salesforce. Geocode fields aren’t visible on records, but you can view them using the Salesforce API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Geocode Fields

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:15.797788309636651%">
          <col style="width:26.382306477093202%">
          <col style="width:57.81990521327014%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5087e74">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5087e77">Standard Address</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5087e80">Geocode Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d5087e74 ">Account</td>

            <td data-label="Standard Address" class="slds-cell-wrap" style="vertical-align:top;" headers="d5087e77 ">Billing Address</td>

            <td data-label="Geocode Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d5087e80 ">
              <ul>
                <li>BillingLatitude</li>

                <li>BillingLongitude</li>

                <li>BillingGeocodeAccuracy</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d5087e74 ">Account</td>

            <td data-label="Standard Address" class="slds-cell-wrap" style="vertical-align:top;" headers="d5087e77 ">Shipping Address</td>

            <td data-label="Geocode Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d5087e80 ">
              <ul>
                <li>ShippingLatitude</li>

                <li>ShippingLongitude</li>

                <li>ShippingGeocodeAccuracy</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d5087e74 ">Contact</td>

            <td data-label="Standard Address" class="slds-cell-wrap" style="vertical-align:top;" headers="d5087e77 ">Mailing Address</td>

            <td data-label="Geocode Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d5087e80 ">
              <ul>
                <li>MailingLatitude</li>

                <li>MailingLongitude</li>

                <li>MailingGeocodeAccuracy</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d5087e74 ">Lead</td>

            <td data-label="Standard Address" class="slds-cell-wrap" style="vertical-align:top;" headers="d5087e77 ">Address</td>

            <td data-label="Geocode Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d5087e80 ">
              <ul>
                <li>Latitude</li>

                <li>Longitude</li>

                <li>GeocodeAccuracy</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Accuracy Values

Accuracy tells you more about the location of a latitude and longitude. For example, `Zip/Postal Code` means that the latitude and longitude indicate the point at the center of the ZIP or postal code area for an address. In this case, a match for the exact street address couldn’t be found.

 
| Accuracy Value | Description |
| --- | --- |
| `Address` | In the same building |
| `NearAddress` | Near the address |
| `Block` | Midway point of the block |
| `Street` | Midway point of the street |
| `ExtendedZip` | Center of the extended ZIP or postal code area |
| `Zip/Postal Code` | Center of the ZIP or postal code area |
| `Neighborhood` | Center of the neighborhood |
| `City` | Center of the city |
| `County` | Center of the county |
| `State/Province` | Center of the state or province |
| `Unknown` | No match for the address was found |