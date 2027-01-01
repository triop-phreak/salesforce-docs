---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f8cd8f4ed0f32270874d0c65ce7de68e8ef73b38ca9995432493834c567ec9d
title: Create Data Attributes for Service Process Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/spd_data_attributes_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.spd_data_attributes_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bff2edeb7229597b85f4c30db71aa491ee11f4b33fcfd70f77c341e37cc3117
description: Create data attributes based on the kind of information to be stored. Data attributes can be of Base or Extended types and can be grouped into sections.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Data Attributes for Service Process Studio

Create data attributes based on the kind of information to be stored. Data attributes can be of Base or Extended types and can be grouped into sections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions with the Industry Service Excellence licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2897e67">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e67 ">To set up and use Service Process Studio:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e67 ">
                <p>Industry Service Excellence permission set </p>
                <p>AND</p>
                <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.spd_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Service Process Studio and learn how to assign them.">Other required
                    object permissions</a></p>
              </td>

            </tr>
          </tbody>
        </table>

Create data attributes in the Service Process Studio and specify the attribute type, parent attribute, display order, and field identifier details.

## Data Attribute Fields

Use this list of Data Attribute fields for your reference.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:18.181818181818183%">
              <col style="width:81.81818181818183%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2897e139">Fields</th>

                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2897e142">Description</th>

              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e139 ">Base</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e142 ">
                  <p>Create a data attribute of the type Base to enable security-related capabilities, such
                    as encryption and field-level security. For example, to store a phone number or approved
                    refund amount, create them as attributes of type Base. Additionally, create a data attribute
                    of type Base if you want to map the data attribute to a relevant field of an object. For
                    example, if you want to store data related to a disputed transaction amount, create a data
                    attribute of type Base with the Base Object as Dispute and Field Identifier as Disputed
                    Amount. </p>
                  <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-service_process_studio-264-0-0-production-enus/49982c28-aadd-4671-9681-db2c642bf0bc/service_process_studio/images/base_attribute.png" alt="attribute of type base"></span></p>
                  <p>When
                    a case is created for a service process request, the Connect API creates a record for the
                    base object and populates the record with all the base attribute values as shown in this
                    example.</p>
                  <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-service_process_studio-264-0-0-production-enus/49982c28-aadd-4671-9681-db2c642bf0bc/service_process_studio/images/base_object_ot_svc.png" alt="base object other than service catalog request"></span></p>
                  <p>If the selected Base Object
                    is Service Catalog Request, the Connect API populates the Service Catalog Request object
                    record with the case Id details and all the base attribute values as shown in this
                    example.</p>
                  <p style="margin-bottom:0;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-service_process_studio-264-0-0-production-enus/49982c28-aadd-4671-9681-db2c642bf0bc/service_process_studio/images/base_object_svc.png" alt="base object is service catalog request"></span></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e139 ">Base Object</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e142 ">
                  <p>The Base Object represents a standard or a custom object where you want to store the
                    value of a base-type data attribute. By default, Service Catalog Request is selected as the
                    Base Object. You can search for and select a different base object. </p>
                  <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-service_process_studio-264-0-0-production-enus/49982c28-aadd-4671-9681-db2c642bf0bc/service_process_studio/images/base_object.png" alt="select base object"></span></p>
                  <p style="margin-bottom:0;">Before you select base
                    objects, see <a href="https://help.salesforce.com/s/articleView?id=ind.spd_considerations_for_selecting_base_objects.htm&amp;release=264.0.0&amp;type=5" title="Before you select a base object, we recommend that you review these considerations.">Considerations for Selecting Base Objects</a>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e139 ">Extended</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e142 ">
                  <p>Store Extended attributes in the Service Catalog Request Extd Attr Val object in the
                    name-value format. When a case is created for a service process request, the Connect API
                    populates the Service Catalog Request Extd Attr Val object record with the service catalog
                    request record reference and all the extended attribute values. These values are saved as
                    multiple records in the name-value pair format as shown in this example. The Service Catalog
                    Request Extd Attr Val object design ensures that the table grows vertically when the number
                    of extended attributes increase. </p>
                  <p style="margin-bottom:0;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-service_process_studio-264-0-0-production-enus/49982c28-aadd-4671-9681-db2c642bf0bc/service_process_studio/images/extended_table.png" alt="Extended_Table"></span></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e139 ">Field Identifier (Applicable only to Base Attributes)</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e142 ">The Field Identifier represents the field of the Base Object. The base object’s field
                  stores the value of the base-type data attribute. You can add custom fields to the base
                  object using the Object Manager. When you add custom fields to the base object, they show up
                  in the Field Identifier.</td>

              </tr>
              <tr class="">
                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e139 ">Derive attribute value at runtime (Applicable only to Base Attributes with the Data
                  Type as Lookup)</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e142 ">
                  <p>To derive the value of a base-type data attribute automatically when a case is created
                    for a service process request, and to establish a relationship between the base objects,
                    select this checkbox along with an appropriate Reference Object. </p>
                  <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-service_process_studio-264-0-0-production-enus/49982c28-aadd-4671-9681-db2c642bf0bc/service_process_studio/images/select_base_object_consideration_1.png" alt="selecting a base object other than service catalog request"></span></p>
                  <p style="margin-bottom:0;">To learn more
                    about when to use derive attribute value at runtime in relationship with the base-type
                    attributes, base objects, and reference objects, see <a href="https://help.salesforce.com/s/articleView?id=ind.spd_considerations_for_selecting_base_objects.htm&amp;release=264.0.0&amp;type=5" title="Before you select a base object, we recommend that you review these considerations.">Considerations for Selecting Base Objects</a>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e139 ">Reference Object (Applicable only to the Data Attributes with the Data Type as
                  Lookup)</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e142 ">
                  <p>The Reference Object is a standard or a custom object for which you need a lookup.
                    Lookup-type data attributes maintain referential integrity by adding accurate references to
                    object records. Both Extended Attributes and Base Attributes support lookups. </p>
                  <p>
                    <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-service_process_studio-264-0-0-production-enus/49982c28-aadd-4671-9681-db2c642bf0bc/service_process_studio/images/fsc_lookup_reference_object.png" alt="Reference Object Field"></span>
                  </p>
                  <p>When the agents view the service process data attributes on the Case Details Lightning
                    component, the lookup-type attributes show navigation links to related records.</p>
                  <p style="margin-bottom:0;">
                    <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-service_process_studio-264-0-0-production-enus/49982c28-aadd-4671-9681-db2c642bf0bc/service_process_studio/images/case_details_lookup_reference.png" alt="Related Record Links In Case Details Component"></span>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e139 ">Display Order</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e142 ">Control the order in which the data attributes are shown within the section on the
                  Case Details Lightning component. For example, in a section if you create three data
                  attributes named A, B, and C with display order 20, 30, and 10 respectively, then the Case
                  Details component shows the attribute C first, followed by attribute A and attribute B.
                </td>

              </tr>
              <tr class="">
                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e139 ">Parent</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e142 ">
                  <p>Use the Parent Attribute option to store an element that contains another element.
                    Parent attributes are of the type Map or List of Map. A List of Map is a key-value table
                    that can look up any entry by key efficiently. A Map stores key value entries, where each
                    key in the map is associated with a value. For example, a fee reversal transaction has
                    multiple parameters associated with it as shown in this example: </p>
                  <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:440px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-service_process_studio-264-0-0-production-enus/49982c28-aadd-4671-9681-db2c642bf0bc/service_process_studio/images/list_of_maps_transactions.png" alt="Fee Reversal Transactions"></span></p>
                  <p>To associate these transaction details with a single transaction record, you can
                    create a parent attribute of type List of Maps named Fee Reversal Transactions and associate
                    this parent attribute with all the attributes representing transaction details as shown in
                    this example.</p>
                  <p style="margin-bottom:0;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-service_process_studio-264-0-0-production-enus/49982c28-aadd-4671-9681-db2c642bf0bc/service_process_studio/images/parent_attribute.png" alt="parent attributes"></span></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e139 ">Default Value</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e142 ">You can specify a default value for a data attribute so that it can be used in case
                  the customer doesn’t provide any relevant information. </td>

              </tr>
              <tr class="">
                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e139 ">Description</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e142 ">Provide details about the data attribute usage and its significance.</td>

              </tr>
              <tr class="">
                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e139 ">Required</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2897e142 ">If you specify a data attribute as mandatory, ensure that you send these attributes to
                  the Connect API call that is used to create a case.</td>

              </tr>
            </tbody>
          </table>