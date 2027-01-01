---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6e45cea65e670ecc2ec35c0f899dd670da444ad9d1294c82cb5992036c658a1
title: Creating and Importing DataRaptor Bundles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_creating_and_importing_dataraptor_bundles_236731.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_and_importing_dataraptor_bundles_236731.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4145b3d42e24044a4ea4f4740fa9fecb899e17c894a376101b9a86e156a9a524
description: There are five DataRaptor bundles that you can specify for a Callout orchestration item. These bundles parse attributes to form corresponding JSON formats to request and receive data in a modular fashion.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Creating and Importing DataRaptor Bundles

There are five DataRaptor bundles that you can specify for a Callout orchestration item. These bundles parse attributes to form corresponding JSON formats to request and receive data in a modular fashion.

Depending on the integration requirements, you can specify Request DR Bundles, Response DR Bundles, or both.

As a system administrator, you must create the following DataRaptor bundles:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21933e31">
            <p style="margin-bottom:0;">Bundle Field Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21933e36">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21933e41">
            <p style="margin-bottom:0;">Data Raptor Bundle Type</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Bundle Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21933e31 ">
            <p style="margin-bottom:0;">Request Items DR Bundle</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21933e36 ">
            <p style="margin-bottom:0;">Prepares a request for individual order items or fulfillment request
              lines and forms a corresponding JSON.</p>
          </td>
          <td data-label="Data Raptor Bundle Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21933e41 ">
            <p style="margin-bottom:0;">Extract (JSON)</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Bundle Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21933e31 ">
            <p style="margin-bottom:0;">Vlocity DataRaptor Bundle</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21933e36 ">
            <p style="margin-bottom:0;">Prepares request for an entire order or a fulfillment request and
              forms a JSON where extracted attributes are grouped under the Order Items
              Node parameter</p>
          </td>
          <td data-label="Data Raptor Bundle Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21933e41 ">
            <p style="margin-bottom:0;">Extract (JSON)</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Bundle Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21933e31 ">
            <p style="margin-bottom:0;">Response Attrs DR Bundle</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21933e36 ">
            <p style="margin-bottom:0;">Parses response from a third-party system and forms a JSON supported
              by DefaultSystemInterface.</p>
          </td>
          <td data-label="Data Raptor Bundle Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21933e41 ">
            <p style="margin-bottom:0;">Transform</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Bundle Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21933e31 ">
            <p style="margin-bottom:0;">Response Items Vlocity DataRaptor Bundle</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21933e36 ">
            <p style="margin-bottom:0;">Parses response from a third-party system for individual order items
              or fulfillment request lines.</p>
          </td>
          <td data-label="Data Raptor Bundle Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21933e41 ">
            <p style="margin-bottom:0;">Load (JSON)</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Bundle Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21933e31 ">
            <p style="margin-bottom:0;">Response Vlocity DataRaptor Bundle</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21933e36 ">
            <p style="margin-bottom:0;">Parses response from a third-party system for an entire order or a
              fulfillment request.</p>
          </td>
          <td data-label="Data Raptor Bundle Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21933e41 ">
            <p style="margin-bottom:0;">Load (JSON)</p>
          </td>
        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

If you set a value for the Vlocity DataRaptor Bundle field, the request is generated by your DataRaptor. That DataRaptor is passed an input orderId with the value equal to your Order record ID.

If you do not set a value for the Vlocity DataRaptor Bundle field, the request is generated by code from the DefaultSystemInterface class.

When the Omnistudio license is activated, Order Management uses the Request Omni Data Transform Name and Request Items Omni Data Transform Name fields for payload generation instead of the Vlocity DataRaptor Bundle and Request Items Vlocity DataRaptor Bundle fields.

For instructions on how to create a DataRaptor, see OmniStudio DataRaptors.

After creating the DataRaptors, you must import them into the application.