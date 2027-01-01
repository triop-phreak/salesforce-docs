---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6779ba52401df1e5be8509b70a3aadb5fbc1d372aac704cd702b35640362062
title: InsProviderNetworkService:getProvidersByNameOrNPI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insprovidernetworkservice__getprovidersbynameornpi.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insprovidernetworkservice__getprovidersbynameornpi.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f277b19cf935528b375e6f8cc9e6ea00a15d895ec3df77d5bf11ad2b185fb769
description: Use this service to allow users to search for Providers using a search key.
products:
  - Insurance
release: "264"
---
# InsProviderNetworkService:getProvidersByNameOrNPI

Use this service to allow users to search for Providers using a search key.

Class:`InsProviderNetworkService`

Method:`getProvidersByNameOrNPI`

## How It Works

1. The service retrieves Provider records where the Firstname, Lastname, or NPI (ProviderIdentifier\_\_c) starts with the `searchKey`.
2. The resulting list is returned as part of the output JSON in the result node.

## User Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47753e79">
              <p style="margin-bottom:0;">Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47753e85">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e79 ">
              <p style="margin-bottom:0;">
                <code>searchKey</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47753e85 ">
              <p>String</p>
              <p style="margin-bottom:0;">Used to check against FirstName, LastName, or
                Provider NPI.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

JSON input is formatted like this:

```json
{
  "searchKey": <search string>
}
```

Sample JSON input with data:

```json
{
  "searchKey": "John"
}
```

## Output JSON

JSON output is formatted like this:

```json
{
  "searchKey": <search string>,
  "result": [
    {
      "Name": <Contact.name field value>,
      "FirstName": <Contact.FirstName field value>,
      "LastName": <Contact.LastName field value>,
      "ProviderIdentifier__c": <Contact.ProviderIdentifier__c field value>,
      "Id": <Contact record ID>,
      "RecordTypeId": <Contact Record Type>
    }
  ],
  "error": "OK"
}
```

Sample JSON output with data, with `searchKey` Joh. Notice how John and Johann are returned in the result.

```json
{
  "searchKey": "Joh",
  "result": [
    {
      "Name": "John Smith",
      "FirstName": "John",
      "LastName": "Smith",
      "ProviderIdentifier__c": "DE0049",
      "Id": "0035w0000396WMzAAM",
      "RecordTypeId": "0125w000001FVCuAAO"
    },
    {
      "Name": "Leslie Johann",
      "FirstName": "Leslie",
      "LastName": "Johann",
      "Id": "0035w00003976D2AAI",
      "RecordTypeId": "0125w000001FVCuAAO"
    },
  ],
  "error": "OK"
}
```