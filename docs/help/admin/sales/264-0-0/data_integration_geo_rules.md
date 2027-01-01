---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e2cf76738d3bf4d8337af020c5302bab89a3f8e3549642f76e92a15de8eab59
title: Geocode Data Integration Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/data_integration_geo_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.data_integration_geo_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6e83e42604ef3e977603e9d9a6bfd666aaf32b5d26c6e38ca1fabfc1442cf9c
description: Geocode rules update your accounts, contacts, and leads with geocodes.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Geocode Data Integration Rules

Geocode rules update your accounts, contacts, and leads with geocodes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:13.333333333333334%">
          <col style="width:13.333333333333334%">
          <col style="width:26.666666666666668%">
          <col style="width:26.666666666666668%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1927e76">Default Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1927e79">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1927e82">How Fields Are Updated</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1927e85">Fields Used to Match Records</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1927e88">Fields Updated</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Default Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1927e76 ">Geocodes for Account Billing Address</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d1927e79 ">Account</td>

            <td data-label="How Fields Are Updated" class="slds-cell-wrap" style="vertical-align:top;" headers="d1927e82 ">Overwrite</td>

            <td data-label="Fields Used to Match Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d1927e85 ">Billing Address</td>

            <td data-label="Fields Updated" class="slds-cell-wrap" style="vertical-align:top;" headers="d1927e88 ">
              <ul>
                <li>BillingLatitude</li>

                <li>BillingLongitude</li>

                <li>BillingGeocodeAccuracy</li>

              </ul>
              <p style="margin-bottom:0;">Latitude, longitude, and accuracy aren’t visible on records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Default Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1927e76 ">Geocodes for Account Shipping Address</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d1927e79 ">Account</td>

            <td data-label="How Fields Are Updated" class="slds-cell-wrap" style="vertical-align:top;" headers="d1927e82 ">Overwrite</td>

            <td data-label="Fields Used to Match Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d1927e85 ">Shipping Address</td>

            <td data-label="Fields Updated" class="slds-cell-wrap" style="vertical-align:top;" headers="d1927e88 ">
              <ul>
                <li>ShippingLatitude</li>

                <li>ShippingLongitude</li>

                <li>ShippingGeocodeAccuracy</li>

              </ul>
              <p style="margin-bottom:0;">Latitude, longitude, and accuracy aren’t visible on records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Default Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1927e76 ">Geocodes for Contact Mailing Address</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d1927e79 ">Contact</td>

            <td data-label="How Fields Are Updated" class="slds-cell-wrap" style="vertical-align:top;" headers="d1927e82 ">Overwrite</td>

            <td data-label="Fields Used to Match Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d1927e85 ">Mailing Address</td>

            <td data-label="Fields Updated" class="slds-cell-wrap" style="vertical-align:top;" headers="d1927e88 ">
              <ul>
                <li>MailingLatitude</li>

                <li>MailingLongitude</li>

                <li>MailingGeocodeAccuracy</li>

              </ul>
              <p style="margin-bottom:0;">Latitude, longitude, and accuracy aren’t visible on records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Default Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d1927e76 ">Geocodes for Lead Address</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d1927e79 ">Lead</td>

            <td data-label="How Fields Are Updated" class="slds-cell-wrap" style="vertical-align:top;" headers="d1927e82 ">Overwrite</td>

            <td data-label="Fields Used to Match Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d1927e85 ">Address</td>

            <td data-label="Fields Updated" class="slds-cell-wrap" style="vertical-align:top;" headers="d1927e88 ">
              <ul>
                <li>Latitude</li>

                <li>Longitude</li>

                <li>GeocodeAccuracy</li>

              </ul>
              <p style="margin-bottom:0;">Latitude, longitude, and accuracy aren’t visible on records.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Geocode Fields and Accuracy](https://help.salesforce.com/s/articleView?id=sales.data_dot_com_clean_geocode_information_fields.htm&release=264.0.0&type=5 "Geocode information identifies a location using a latitude, a longitude, and an accuracy rating. Geocode fields are available for standard addresses on accounts, contacts, and leads in Salesforce. Geocode fields aren’t visible on records, but you can view them using the Salesforce API.")