---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f18538cb5e743d8a7551a972863bea4b26fac40214c409c9ed8e95ea37892d7b
title: GetObjectIdFromInteractionObject Method
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_getobjectidfrominteractionobject_method_660798.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getobjectidfrominteractionobject_method_660798.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a29046bf67e5b3d220bd08466c410fb4b661f051a76b9f6763de7d5c5d18a72e
description: A method of the GetObjectFromInteraction class that gets Account and Contact information from the Customer Interaction record, the GetObjectIdFromInteractionObject returns the information as a flat JSON structure.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# GetObjectIdFromInteractionObject Method

A method of the GetObjectFromInteraction class that gets Account and Contact information from the Customer Interaction record, the GetObjectIdFromInteractionObject returns the information as a flat JSON structure.

Class: GetObjectFromInteractionGetObjectFromInteraction Class

## Signature

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d333597e38">
              <p style="margin-bottom:0;">Access</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d333597e43">
              <p style="margin-bottom:0;">Implementation</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d333597e48">
              <p style="margin-bottom:0;">Signature</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e38 ">
              <p style="margin-bottom:0;">global</p>
            </td>
            <td data-label="Implementation" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e43 ">
              <p style="margin-bottom:0;">
                VlocityOpenInterface2
              </p>
            </td>
            <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e48 ">
              <p style="margin-bottom:0;">Object: invokeMethod(String methodName,
                Map<code>&lt;String,Object&gt;</code> inputs,
                Map<code>&lt;String,Object&gt;</code> output,
                Map<code>&lt;String,Object&gt;</code> options)</p>
            </td>
          </tr>
        </tbody>
      </table>

## How it Works

If the org has a **VlocityMetadata** platform cache partition, the `InteractionFieldList` fieldsets for the Account and Contact objects are stored in the cache.

If the `inputMap` has `DoSkipFieldSet` parameter and it is set to true, the fieldsets are not read and the class returns the default fields. For custom fields, you must include the inputMap key `AccountFieldList` (for the Account object) and `ContactFieldList` (for the Contact object). These are comma separated fields and should not include the default fields.

## Default Fields

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d333597e123">
              <p style="margin-bottom:0;">Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d333597e128">
              <p style="margin-bottom:0;">Fields</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e123 ">
              <p style="margin-bottom:0;">Account</p>
            </td>
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e128 ">
              <p style="margin-bottom:0;">Id, Name, Phone, Type, RecordTypeId, RecordType.DeveloperName,
                PhotoUrl, BillingAddress, BillingCity, BillingCountry, BillingPostalCode,
                BillingState, BillingStreet, Industry, Website,
                CalculatedAddress__c</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e123 ">
              <p style="margin-bottom:0;">Contact</p>
            </td>
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e128 ">
              <p style="margin-bottom:0;">Id, Birthdate, Email, FirstName, LastName, MailingAddress,
                MailingCity, MailingCountry, MailingPostalCode, MailingState,
                MailingStreet, Name, Phone, PhotoUrl, RecordTypeId,
                RecordType.DeveloperName, Salutation, Title,
                CustomerSentiment__c</p>
            </td>
          </tr>
        </tbody>
      </table>

## Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d333597e168">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d333597e173">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e168 ">
              <p style="margin-bottom:0;">inputMap</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e173 ">
              <p style="margin-bottom:0;">Map<code>&lt;String,Object&gt;</code> of the required input
                parameters for the method.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e168 ">
              <p style="margin-bottom:0;">outputMap</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e173 ">
              <p style="margin-bottom:0;">Optional: Map<code>&lt;String,Object&gt;</code> to store the result
                value.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e168 ">
              <p style="margin-bottom:0;">optionsMap</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e173 ">
              <p style="margin-bottom:0;">Map<code>&lt;String,Object&gt;</code> of the optional input
                parameters for the method.</p>
            </td>
          </tr>
        </tbody>
      </table>

## Input

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d333597e234">
              <p style="margin-bottom:0;">Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d333597e239">
              <p style="margin-bottom:0;">Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d333597e244">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e234 ">
              <p style="margin-bottom:0;">InteractionId</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e239 ">
              <p style="margin-bottom:0;">Salesforce Id</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e244 ">
              <p style="margin-bottom:0;">(required) Customer Interaction record Id.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e234 ">
              <p style="margin-bottom:0;">DoSkipFieldSet</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e239 ">
              <p style="margin-bottom:0;">Boolean</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e244 ">
              <p style="margin-bottom:0;">Do not query for the fieldsets used in the class to add fields to
                the query.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e234 ">
              <p style="margin-bottom:0;">ContactFieldList</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e239 ">
              <p style="margin-bottom:0;">Comma-separated list of field names</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e244 ">
              <p style="margin-bottom:0;">Append to the list of fields from the Contact object to the returned
                data.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e234 ">
              <p style="margin-bottom:0;">AccountFieldList</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e239 ">
              <p style="margin-bottom:0;">Comma-separated list of field names</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d333597e244 ">
              <p style="margin-bottom:0;">Append to the list of fields from the Account object to the returned
                data.</p>
            </td>
          </tr>
        </tbody>
      </table>

## Output

Returns a flat JSON object.

```
[    
    {        
        "calcAddress__c": "2201 San Jose Drive, Antioch California 94509",        
        "vlocityins2__CalculatedAddress__c": "2201 San Jose DriveAntioch                  California 94509",        
        "Website": null,        "Industry": null,        
        "BillingStreet": "2201 San Jose Drive",        
        "BillingState": "California",        
        "BillingPostalCode": "94509",
        "BillingCountry": "United States",
        "BillingCity": "Antioch",
        "BillingAddress": {
            "city": "Antioch",
            "country": "United States",
            "geocodeAccuracy": null,
            "latitude": null,
            "longitude": null,
            "postalCode": "94509",
            "state": "California",
            "street": "2201 San Jose Drive"
        },
        "PhotoUrl": "/services/images/photo/0016g0000060IgsAAE",
        "RecordType.DeveloperName": "PersonAccount",
        "RecordTypeId": "0126g000000y7CPAAY",
        "Type": "Customer",
        "Phone": "9999999999",
        "Name": "Jack Rossi",
        "Id": "0016g0000060IgsAAE"
    }
]
```