---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 587fe0724d7443ea29976d28f038f5a587187905833a14c749f126c01965848f
title: download
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/apex-reference/apex-externalcustomsearchcalloutservice-download.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-externalcustomsearchcalloutservice-download.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06c9427775949f3502f127365397b21715fadb29aab8d6d50f4c24cf09b41fc5
products:
  - Life Sciences
---

# `download`

Downloads provider account information from an external system. Search Before Create calls [`executeCallout`](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-externalcustomsearchcalloutservice.md#executecallout) with `requestGuid` set to `Download` when you add account information from a search result.

Insert the returned records in your class. Return a response that Search Before Create can align to those records.

## Signature

`public industriesintegrationfwk.IntegrationCalloutResponse executeCallout(String requestGuid, String inputRecordId, String payload, Map<String, Object> attributes)`

## Parameters

- _requestGuid_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    Set to `Download`.

- _inputRecordId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    ID of the record passed with the request.

- _payload_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    JSON body that identifies the external record to download. See the example on this page.

- _attributes_

  - : Type: [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm)\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), Object>

    Integration service attributes and the values configured for the integration definition.

## Return Value

Type: `industriesintegrationfwk.IntegrationCalloutResponse`

Return the downloaded records in `returnValue`. Set `isSuccess` to `true` when the records are inserted.

`resultEntities` can include `Account`, `ContactPointAddress`, `BusinessLicense`, `HealthcareProvider`, `HealthcareProviderSpecialty`, `CareSpecialty`, and `PersonLanguage`. Include `mdmIdentifiers` for the external record.

Use `@{ref_...}` placeholders, such as `@{ref_Account_WUSP00521620.id}`, where a field references another record in the same response.

## Example

Search Before Create sends this payload for a download from search outside a territory and from advanced search.

```json
{
  "dataSource": "Onekey",
  "entityType": "individual",
  "countryCode": "US",
  "externalId": "WUSF00086438",
  "inContract": false
}
```

Response:

```json
{
  "response": {
    "results": [
      {
        "resultEntities": {
          "ContactPointAddress": [
            {
              "lsc4ce__SourceSystemIdentifier__c": "WUS00007506677_WUSP00521620",
              "Country": "US",
              "Street": "Po Box 1788",
              "PostalCode": "24614 1788",
              "City": "GRUNDY",
              "IsPrimary": false,
              "IsActive": true,
              "Name": "Po Box 1788",
              "ParentId": "@{ref_Account_WUSP00521620.id}",
              "Id": "8IWSM000002CkFe2AK"
            }
          ],
          "Account": [
            {
              "SourceSystemIdentifier": "WUSP00521620",
              "RecordTypeId": "012SM000001EF3WYAW",
              "PersonBirthdate": "1997-01-01",
              "PersonTitle": "Pharmacist",
              "PersonGender": "Female",
              "FirstName": "Emily",
              "MiddleName": "D",
              "LastName": "Tester",
              "Id": "001Ws00004IyVdyIAF",
              "IsActive": true
            }
          ]
        },
        "mdmIdentifiers": {
          "isInContract": false,
          "id": "WUSP00521620",
          "entityType": "individual"
        }
      }
    ]
  },
  "isSuccess": true
}
```
