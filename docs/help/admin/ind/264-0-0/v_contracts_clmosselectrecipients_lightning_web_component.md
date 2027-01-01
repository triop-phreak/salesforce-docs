---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12cccbd3295791fc3aba52167ecebbb64285a6ccf9b8cbde31f45d96bc4f66a6
title: clmOsSelectRecipients Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_clmosselectrecipients_lightning_web_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_clmosselectrecipients_lightning_web_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f00bb3bb4702c117c12c250c5c86b07ae10495d21510718205f4d23fdf564883
description: This Lightning Web Component is an OmniscriptBaseMixin that returns a list of contacts, and adds the routing number, recipient role, and recipient type for sending eSignatures to DocuSign.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# clmOsSelectRecipients Lightning Web Component

This Lightning Web Component is an **OmniscriptBaseMixin** that returns a list of contacts, and adds the routing number, recipient role, and recipient type for sending eSignatures to DocuSign.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d144524e43">
              <p style="margin-bottom:0;">Property Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d144524e48">
              <p style="margin-bottom:0;">Required?</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d144524e53">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d144524e43 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">generic-data</strong>
              </p>
            </td>
            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d144524e48 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144524e53 ">
              <p>List of contacts.</p>
              <p>Expected attributes for each
                contact:</p>
              <ul>
                <li>
                  <p>Name</p>
                </li>
                <li>
                  <p>Email</p>
                </li>
                <li>
                  <p>Id</p>
                </li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d144524e43 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">is-draggable</strong>
              </p>
            </td>
            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d144524e48 ">
              <p style="margin-bottom:0;">No</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144524e53 ">
              <p style="margin-bottom:0;">Boolean value to enable the list of recipients to have drag and
                drop functionality</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d144524e43 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">is-deletable</strong>
              </p>
            </td>
            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d144524e48 ">
              <p style="margin-bottom:0;">No</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144524e53 ">
              <p style="margin-bottom:0;">Boolean value to enable the ability to delete a row in the
                recipient list</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d144524e43 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">is-search-available</strong>
              </p>
            </td>
            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d144524e48 ">
              <p style="margin-bottom:0;">No</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144524e53 ">
              <p style="margin-bottom:0;">Boolean value to enable the ability to filter from the recipient
                list</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d144524e43 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">show-access-code</strong>
              </p>
            </td>
            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d144524e48 ">
              <p style="margin-bottom:0;">No</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144524e53 ">
              <p style="margin-bottom:0;">Boolean value to enable access code for each recipient</p>
            </td>
          </tr>
        </tbody>
      </table>

## Event Handlers

This component returns a list of contacts when the user interacts with it. This component returns the data with the following structure.

```
[
 { 
   "name": "STRING",
   "id": "STRING",          //Salesforce record id
   "email": "STRING",
   "recipientId": NUMBER,    //Unique identifier in the contact list provided
   "routingNumber": NUMBER, 
   "recipientType": "STRING",
   "recipientLocale": "STRING",
   "Select": true,
   "signerRole": INTEGER,
   "recipientAccessCode" : "STRING"
 }
]
```

## Files Included

**clmOsSelectRecipients** LWC includes the following files:

- **clmOsSelectRecipients.html**
- **clmOsSelectRecipients.js**
- **clmOsSelectRecipients.css**
- **clmOsSelectRecipients.js-meta.xml**

## Other Vlocity and Salesforce Lightning Web Components Included

The **clmOsSelectRecipients** Lightning Web Component extends the OmniscriptBaseMixin component.

Vlocity Lightning Web Components included:

- **genericDocSignUtil**
- **clmCustomLabels**

Salesforce Lightning Web Components included:

- **api**
- **track**
- **LightningElement**

## Used in Other Vlocity CLM Lightning Web Components

None.