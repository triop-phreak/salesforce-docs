---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2798799846604d7becb28e365c3041a67ed21d709ef3a242285face3d1a59f62
title: Travel Mode Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_travel_mode_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_travel_mode_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f406fad1a774c3c390d3703166842f2f8bf1995e0980e0c73fd968c757a066c
description: Travel Modes have the following fields.
products:
  - Field Service
release: "264"
---
# Travel Mode Fields

Travel Modes have the following fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128666e69">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128666e72">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d128666e69 ">Can Use Toll Roads</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d128666e72 ">Indicates if the vehicle is allowed to drive on toll roads. The default value is
              'false'.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d128666e69 ">Is transporting Hazmat</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d128666e72 ">Indicates if the vehicle is transporting hazardous materials. The default value is
              'false'.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d128666e69 ">Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d128666e72 ">Name of the Travel Mode.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d128666e69 ">Transport Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d128666e72 ">
              <p>Type of transportation. </p>
              <p>Possible values are: </p>
              <ul>
                <li><code>Bicycle</code></li>
                <li><code>Car</code></li>
                <li><code>Heavy Truck</code></li>
                <li><code>Light Truck</code></li>
                <li><code>Walking</code></li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>