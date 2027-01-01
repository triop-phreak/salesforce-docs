---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e841257e25a73fdc1f2a069c6c80a7062597e6c1b7079bf4fca28bba5bb7285e
title: OData 4.0 and 4.01 Type Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/odata_type_mapping_v4.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.odata_type_mapping_v4.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcb921ed0bf02b427af05c2b924044c834b3a531f66801663ce6ddc9eebc113c
description: Understand how the OData 4.0 and 4.01 adapters for Salesforce Connect maps OData types to Salesforce metadata field types.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# OData 4.0 and 4.01 Type Mapping

Understand how the OData 4.0 and 4.01 adapters for Salesforce Connect maps OData types to Salesforce metadata field types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience (not for high-data-volume
            external objects)</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Developer</strong> Edition</p>
            <p style="margin-bottom:0;">Available for an extra cost
              in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

Salesforce Connect supports only the following types when syncing metadata and converting values between Salesforce and an external system.

## OData 4.0 and 4.01 Primitive Types

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d207427e80">OData 4.0 and 4.01 Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d207427e83">Salesforce Metadata Field Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="OData 4.0 and 4.01 Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e80 ">Binary</td>

            <td data-label="Salesforce Metadata Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e83 ">TextArea</td>

          </tr>
          <tr class="">
            <td data-label="OData 4.0 and 4.01 Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e80 ">Boolean</td>

            <td data-label="Salesforce Metadata Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e83 ">Checkbox</td>

          </tr>
          <tr class="">
            <td data-label="OData 4.0 and 4.01 Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e80 ">Byte</td>

            <td data-label="Salesforce Metadata Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e83 ">Number</td>

          </tr>
          <tr class="">
            <td data-label="OData 4.0 and 4.01 Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e80 ">Date</td>

            <td data-label="Salesforce Metadata Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e83 ">DateTime with time properties set to 0</td>

          </tr>
          <tr class="">
            <td data-label="OData 4.0 and 4.01 Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e80 ">DateTimeOffset</td>

            <td data-label="Salesforce Metadata Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e83 ">DateTime</td>

          </tr>
          <tr class="">
            <td data-label="OData 4.0 and 4.01 Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e80 ">Decimal</td>

            <td data-label="Salesforce Metadata Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e83 ">Number</td>

          </tr>
          <tr class="">
            <td data-label="OData 4.0 and 4.01 Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e80 ">Double</td>

            <td data-label="Salesforce Metadata Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e83 ">Number</td>

          </tr>
          <tr class="">
            <td data-label="OData 4.0 and 4.01 Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e80 ">Guid</td>

            <td data-label="Salesforce Metadata Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e83 ">Text</td>

          </tr>
          <tr class="">
            <td data-label="OData 4.0 and 4.01 Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e80 ">Int16</td>

            <td data-label="Salesforce Metadata Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e83 ">Number</td>

          </tr>
          <tr class="">
            <td data-label="OData 4.0 and 4.01 Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e80 ">Int32</td>

            <td data-label="Salesforce Metadata Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e83 ">Number</td>

          </tr>
          <tr class="">
            <td data-label="OData 4.0 and 4.01 Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e80 ">Int64</td>

            <td data-label="Salesforce Metadata Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e83 ">Number</td>

          </tr>
          <tr class="">
            <td data-label="OData 4.0 and 4.01 Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e80 ">Byte</td>

            <td data-label="Salesforce Metadata Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e83 ">Number</td>

          </tr>
          <tr class="">
            <td data-label="OData 4.0 and 4.01 Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e80 ">Single</td>

            <td data-label="Salesforce Metadata Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e83 ">Number</td>

          </tr>
          <tr class="">
            <td data-label="OData 4.0 and 4.01 Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e80 ">String</td>

            <td data-label="Salesforce Metadata Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d207427e83 ">
              <p>Depends on the declared maximum length of the OData string column.</p>
              <ul>
                <li>OData declared maximum length: not declared<ul>
                    <li>Salesforce field type: Text</li>

                    <li>Salesforce field length attribute: 128 characters</li>

                  </ul>
                </li>

                <li>OData declared maximum length: 255 or fewer characters<ul>
                    <li>Salesforce field type: Text</li>

                    <li>Salesforce field length attribute: Same as declared</li>

                  </ul>
                </li>

                <li>OData declared maximum length: More than 255 characters<ul>
                    <li>Salesforce field type: LongTextArea</li>

                    <li>Salesforce field length attribute: Same as declared</li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)

Tip A binary value from an external system is represented in Salesforce as a base64-encoded string. You can convert it to a value of type `Blob` by using the `EncodingUtil.base64Decode(inputString)` Apex method.

## OData 4.0 and 4.01 Complex Types

Salesforce Connect supports OData complex types as follows.

#### See Also

- [Sync an External Data Source for Salesforce Connect](https://help.salesforce.com/s/articleView?id=platform.platform_connect_considerations_sync.htm&release=264.0.0&type=5 "When you validate and sync an external data source, it creates or overwrites Salesforce external objects that map to the external system’s schema. Syncing doesn’t copy any data into your Salesforce org or write data from your org to the external system.")
- [Custom Field Types](https://help.salesforce.com/s/articleView?id=custom_field_types.htm&language=en_US)
- [Custom Field Attributes](https://help.salesforce.com/s/articleView?id=custom_field_attributes.htm&language=en_US)
- [OData Reference for Salesforce Connect OData Adapters](https://help.salesforce.com/s/articleView?id=platform.odata_reference.htm&release=264.0.0&type=5 "Get to know the Salesforce implementation of the OData protocol for accessing external systems with Salesforce Connect.")
- [_Apex Developer Guide_ : EncodingUtil Class: `base64Decode(inputString)`](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_restful_encodingUtil.htm#apex_System_EncodingUtil_base64Decode)
- [_Visualforce Developer Guide_ : `apex:image`](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_compref_image.htm)