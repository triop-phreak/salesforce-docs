---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26918ead3c206f3fc66d2ba9a6b0eae54b4af52ce6f2e78af6b8fa27aa1df0fe
title: clmOSGenericSelectableItems Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_clmosgenericselectableitems_lightning_web_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_clmosgenericselectableitems_lightning_web_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d7ddb98aee343114e51d9470e5475433a6412a40b0a6217b37a41c5adff7b28
description: This Lightning Web Component is an OmniscriptBaseMixin that returns a list of generic objects. In this case, the LWC lists documents for sending eSignatures to DocuSign. These documents are attached to an object.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# clmOSGenericSelectableItems Lightning Web Component

This Lightning Web Component is an **OmniscriptBaseMixin** that returns a list of generic objects. In this case, the LWC lists documents for sending eSignatures to DocuSign. These documents are attached to an object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is available only for ​Salesforce Industries Communications, Media, and Energy Fall '20 users.

## Data Handling

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84175e43">
              <p style="margin-bottom:0;">Property Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84175e48">
              <p style="margin-bottom:0;">Required?</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84175e53">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d84175e43 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">generic-data</strong>
              </p>
            </td>
            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d84175e48 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84175e53 ">
              <p>A list of documents linked to a record.</p>
              <p>Expected
                attributes for each document:</p>
              <ul>
                <li>
                  <p>name</p>
                </li>
                <li>
                  <p>sourceType</p>
                </li>
                <li>
                  <p>fileExtension</p>
                </li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d84175e43 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">columns</strong>
              </p>
            </td>
            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d84175e48 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84175e53 ">
              <p>Array of objects that defines the columns displayed in the
                table.</p>
              <p>See the following sample
                format:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">[
    {
        "fieldName": "name",
        "label": "Name"
    },
    {
        "fieldName": "fileExtension",
        "label": "File Type"
    },
    {
        "fieldName": "sourceType",
        "label": "Source Type"
    }
]</code></pre>
            </td>
          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d84175e43 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">multi-select</strong>
              </p>
            </td>
            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d84175e48 ">
              <p style="margin-bottom:0;">No</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84175e53 ">
              <p style="margin-bottom:0;">Enables the ability to select multiple items</p>
            </td>
          </tr>
        </tbody>
      </table>

## Event Handlers

This component returns a list of contacts when the user interacts with it. This component returns the data with the following structure.

```
[
  {
    "sourceType": "Content|Attachment",
    "sourceId": Id,
    "name": "STRING",
    "id": Id,
    "fileExtension": "STRING",
    "Select": BOOLEAN
  }
]
```

## Files Included

**clmOsGenericSelectableItems** includes the following files:

- **clmOsGenericSelectableItems.html**
- **clmOsGenericSelectableItems.js**
- **clmOsGenericSelectableItems.css**
- **clmOsGenericSelectableItems.js-meta.xml**

## Other Vlocity and Salesforce Lightning Web Components Included

The **clmOsGenericSelectablesItems** Lightning Web Component extends the OmniscriptBaseMixin component.

Vlocity Lightning Web Components included:

- **genericDocuSignUtil**
- **clmCustomLabels**

Salesforce Lightning Web Components included:

- **api**
- **track**
- **LightningElement**

## Used in Other CLM Lightning Web Components

None.