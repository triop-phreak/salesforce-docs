---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca0633a98e111184f0ebd786791f4257b5258c16ab5100e2107835d70391f64e
title: InsProviderNetworkService:getProvidersDetail
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insprovidernetworkservice__getprovidersdetail.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insprovidernetworkservice__getprovidersdetail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6251ead75285f07352272546a7f570c5dce9b9bf1ef4edbbbf3025696c416619
description: This service allows you to retrieve Provider information, including group affiliations and locations.
products:
  - Insurance
release: "264"
---
# InsProviderNetworkService:getProvidersDetail

This service allows you to retrieve Provider information, including group affiliations and locations.

Class:`InsProviderNetworkService`

Method:`getProvidersDetail`

## How It Works

1. Using the Id, the service searches for the Provider record (Contact) using constructed SOQL with a number of inner queries, including related records.
2. If fieldSetName is set as part of input, its fields as used for Provider details.
3. If no fieldset is provided in the input, the following default set of fields will be included in the Provider details (Contact):
    
    - Id
    - FirstName
    - LastName
    - Email
    - Phone
    - Fax
    - ProviderIdentifier\_\_c
    - Has24x7Service\_\_c
    - MailingStreet
    - MailingCity
    - MailingState
    - MailingPostalCode
    - MailingCountry
4. The result includes AccountContactRelations (Provider Location and Provider Group) with the following fields:
    
    - AccountId
    - Account.Name
    - Account.RecordTypeId
    - Account.BillingStreet
    - Account.BillingCity
    - Account.BillingState
    - Account.BillingPostalCode
    - Account.BillingCountry
    - IsPrimaryRelationship\_\_c
    - OperatingHoursId\_\_c
5. The resulting data in the form of a Contact object instance is deserialized and parsed to Map <_String_, _Object_\> and returned as part of an output JSON in the `result` node.

## User Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79959e250">
              <p style="margin-bottom:0;">Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79959e256">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d79959e250 ">
              <p style="margin-bottom:0;">
                <code>id</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79959e256 ">
              <p style="margin-bottom:0;">Provider record ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d79959e250 ">
              <p style="margin-bottom:0;">
                <code>fieldSetName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79959e256 ">
              <p style="margin-bottom:0;">Contact object fieldset name</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

JSON input is formatted like this:

```json
{
  "Id": <Contact Id>,
  "fieldSetName": <Contact object fieldset>
}
```

Sample JSON input with data:

```json
{
  "Id": "0035w0000396WMzAAM",
  "fieldSetName": "ProviderFieldSet"
}
```

## Output JSON

JSON output is formatted like this:

```json
{
  "fieldSetName": <COntact fieldset used during service call>,
  "Id": <Provider/Contact record ID used during service call>,
  "result": {
    "RecordTypeId": <Contact Record Type>,
    "Id": <Contact record ID>,
    "Field 1": <Contact object field value>,
    "Field 2": <Contact object field value>,
    "AccountContactRelations": {
      "records": [
        {
          "Account": {
            "Id": <Account record ID>,
            "BillingCountry": <Account.BillingCountry value>,
            "BillingCity": <Account.BillingCity value>,
            "RecordTypeId": <Account Record Type>,
            "Name": <Account.Name value>
          },
          "IsPrimaryRelationship__c": <Primary relationship indicator>,
          "AccountId": <Account record ID>,
          "Id": <AccountContactRelation record ID>,
          "ContactId": <Contact record ID>
        }
      "done": true,
      "totalSize": <AccountContactRelations count>
    }
  },
  "error": "OK"
}
```

Sample JSON output with data.

```json
{
  "fieldSetName": "ProviderFieldSet",
  "Id": "0035w0000396WMzAAM",
  "result": {
    "RecordTypeId": "0125w000001FVCuAAO",
    "Id": "0035w0000396WMzAAM",
    "Email": "lesliejohann@email.com",
    "Name": "Leslie Johann",
    "AccountContactRelations": {
      "records": [
        {
          "Account": {
            "Id": "0015w00002EiEyNAAV",
            "BillingCountry": "Germany",
            "BillingCity": "Berlin",
            "RecordTypeId": "0125w000001FVChAAO",
            "Name": "Berlin Facility (Location)"
          },
          "IsPrimaryRelationship__c": false,
          "AccountId": "0015w00002EiEyNAAV",
          "Id": "07k5w00000JPRM0AAP",
          "ContactId": "0035w0000396WMzAAM"
        },
        {
          "Account": {
            "Id": "0015w00002EiF2KAAV",
            "RecordTypeId": "0125w000001FVCgAAO",
            "Name": "First EU Medical Group"
          },
          "IsPrimaryRelationship__c": false,
          "AccountId": "0015w00002EiF2KAAV",
          "Id": "07k5w00000JPRMFAA5",
          "ContactId": "0035w0000396WMzAAM"
        }
      ],
      "done": true,
      "totalSize": 2
    }
  },
  "error": "OK"
}
```