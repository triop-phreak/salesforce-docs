---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 124ec05167984c3805c2aa1c26050172673b3c77b9edad64b6f65a6be6a09a75
title: Required Field Mappings to Activate to B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_req_commerce_cloud_connector_activation_data_field_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_req_commerce_cloud_connector_activation_data_field_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa59a5b3d93235b57dee71b00c9c27d3b9aeeb9eadf0629ff2400c932db06561
description: When activating a segment to B2C Commerce, certain data field mappings are required for B2C Commerce and non-B2C Commerce data sources.
products:
  - Data 360
release: "264"
---
# Required Field Mappings to Activate to B2C Commerce

When activating a segment to B2C Commerce, certain data field mappings are required for B2C Commerce and non-B2C Commerce data sources.

## B2C Commerce Data Source

When activating a B2C Commerce data source, the data fields from the Sales Order Customer data lake object (DLO) must be mapped to the Individual data model object (DMO) in Data Cloud. The field mappings are automatically deployed by the B2C Commerce Connector Order Bundle. All required DMO fields must have valid values.

   
| DLO NAME | DLO FIELD | DMO NAME | DMO FIELD |
| --- | --- | --- | --- |
| Sales Order Customer | customerId | Individual | CustomerId |
| Sales Order Customer | customerListId | Individual | CustomerListId |
| Sales Order Customer | customerNo | Individual | CustomerNo |
| Sales Order Customer | usId | Individual | UsId |
| Sales Order Customer | visitorID | Individual | IndividualId |

## Non-B2C Commerce Data Source

When activating a non-B2C Commerce data source (for example: Amazon S3), the data fields used to store the B2C Commerce fields in your DLO, must be mapped as custom fields to the Individual DMO in Data Cloud. All required DMO fields must have valid values.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d189973e155">DMO NAME</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d189973e157">DMO FIELD</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="DMO NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d189973e155 ">Individual</td>
            <td data-label="DMO FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d189973e157 ">CustomerId</td>
          </tr>
          <tr class="">
            <td data-label="DMO NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d189973e155 ">Individual</td>
            <td data-label="DMO FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d189973e157 ">CustomerListId</td>
          </tr>
          <tr class="">
            <td data-label="DMO NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d189973e155 ">Individual</td>
            <td data-label="DMO FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d189973e157 ">CustomerNo</td>
          </tr>
          <tr class="">
            <td data-label="DMO NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d189973e155 ">Individual</td>
            <td data-label="DMO FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d189973e157 ">UsId</td>
          </tr>
          <tr class="">
            <td data-label="DMO NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d189973e155 ">Individual</td>
            <td data-label="DMO FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d189973e157 ">IndividualId</td>
          </tr>
          <tr class="">
            <td data-label="DMO NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d189973e155 ">Individual</td>
            <td data-label="DMO FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d189973e157 ">
              <p>InternalOrganizationId</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This field is SiteId in Commerce Cloud</div>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

For Amazon S3, map SiteId using the Organizational Unit Identifier. Ingestion API isn’t supported for non-B2C Commerce activations.