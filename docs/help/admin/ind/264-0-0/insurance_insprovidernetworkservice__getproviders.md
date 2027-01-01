---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15d7e8934aba9c4d40899697f8bd1bf60e52f471ad66e022b8459285653ec70a
title: InsProviderNetworkService:getProviders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insprovidernetworkservice__getproviders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insprovidernetworkservice__getproviders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efcaa4cebeda1a7c47fddf069bf9c044ce0f36a2a6535774eba7dcfa9bc3c44c
description: Use this service to get a list of Providers and Provider Networks, based on the contact name, postal code, or profile attributes.
products:
  - Insurance
release: "264"
---
# InsProviderNetworkService:getProviders

Use this service to get a list of Providers and Provider Networks, based on the contact name, postal code, or profile attributes.

Results are sorted only if the two new remote options, `contactLongitudeSort` , and `contactLatitudeSort`, are not empty and have valid values.

Results are sorted nearest to farthest, based on the contact's mailing address relative to the given coordinates (i.e., `contactLongitudeSort` and `contactLatitudeSort`).

Providers found from contacts without a mailing address are placed last in the sort.

Class: `InsProviderNetworkService`

Method: `getProviders`

## How It Works

1. The service searches Providers (Contacts) using the `contactFilter` (first name, last name, mailing postal code).
2. Uses returned contacts as the `objectId` (where objectId\_\_c = contactId) to search the attributeAssignment table.
3. Applies the `attributeFilter` (if used).
4. Uses the `contactIds` to get `ProviderNetworks` from `ProviderNetworkMembers`.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33094e132">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33094e138">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d33094e132 ">
              <p style="margin-bottom:0;">
                <code>contactFilter</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33094e138 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Contact fields: FirstName, LastName,
                MailingPostalCode.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d33094e132 ">
              <p style="margin-bottom:0;">
                <code>attributeFilter</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33094e138 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Profile attributes: <code>categoryname</code>
                and <code>attributename</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d33094e132 ">
              <p style="margin-bottom:0;">
                <code>contactLongitudeSort</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33094e138 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Longitude value of contact address as per
                <code>MailingLongitude</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d33094e132 ">
              <p style="margin-bottom:0;">
                <code>contactLatitudeSort</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33094e138 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Latitude value of contact address as per
                <code>MailingLatitude</code>.
              </p>
            </td>

          </tr>
        </tbody>
      </table>