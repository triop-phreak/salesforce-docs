---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90bbbf0e3c5352699265cbe267572324e0fdbe7f2677c1ec298c4b0e8632ab04
title: search
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/apex-reference/apex-externalcustomsearchcalloutservice-search.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-externalcustomsearchcalloutservice-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 171f5346aa3fe6b7c90e0aadf392f1775cb4dd46d6deab7c016604b081663ae1
products:
  - Life Sciences
---

# `search`

Searches an external system for provider records. Search Before Create calls [`executeCallout`](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-externalcustomsearchcalloutservice.md#executecallout) with `requestGuid` set to `Search`.

## Signature

`public industriesintegrationfwk.IntegrationCalloutResponse executeCallout(String requestGuid, String inputRecordId, String payload, Map<String, Object> attributes)`

## Parameters

- _requestGuid_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    Set to `Search`.

- _inputRecordId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    ID of the record passed with the request.

- _payload_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    JSON search request body to send to the external service. See the examples on this page.

- _attributes_

  - : Type: [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm)\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), Object>

    Integration service attributes and the values configured for the integration definition.

## Return Value

Type: `industriesintegrationfwk.IntegrationCalloutResponse`

Return the external response in `returnValue`. Search Before Create renders the results when `returnValue` uses the response structure in the example.

`mdmIdentifiers.entityType` identifies the result. The sample responses use `individual`, `workplace`, and `activity`.

`resultEntities` can include `Account`, `HealthcareProvider`, `ContactPointAddress`, `CareSpecialty`, `HealthcareProviderSpecialty`, `PersonLanguage`, `BusinessLicense`, `ContactPointEmail`, `ContactPointPhone`, `HealthcareProviderNpi`, and `ProviderAffiliation`.

## Example

Search outside a territory. `entityType` is `personaccount` for a person account and `businessaccount` for a business account.

```json
{"fields":{"fulltext":["garry"]},"isInContract":false,"entityType":"personaccount","countryCode":"US","dataSource":"Onekey"}
```

```json
{"fields":{"fulltext":["garry"]},"isInContract":false,"entityType":"businessaccount","countryCode":"US","dataSource":"Onekey"}
```

Advanced search. Field names use the `ObjectName.FieldName` format.

```json
{"fields":{"ContactPointAddress.CountryCode":["US"],"Account.LastName":["Morita"]},"isInContract":false,"entityType":"personaccount","countryCode":"US","dataSource":"Onekey"}
```

Response:

```json
{
  "response": {
    "results": [
      {
        "mdmIdentifiers": {
          "id": "WUSR06756154",
          "entityType": "individual",
          "isInContract": false
        },
        "resultEntities": {
          "Account": [
            {
              "FirstName": "Kari",
              "LastName": "Morris",
              "MiddleName": "Cordell",
              "RecordTypeId": "012SG0000005oBgXYAU"
            }
          ],
          "HealthcareProvider": [
            {
              "AccountId": "@{ref_Account_WUSR06756154.id}",
              "Name": "Morris",
              "Status": "Active",
              "IsPrimaryProvider": true,
              "IsPrivacyLawEnabled": false
            }
          ],
          "ContactPointAddress": [
            {
              "ParentId": "@{ref_Account_WUSR06756154.id}",
              "Name": "194 Doctors Dr",
              "Street": "194 Doctors Dr",
              "City": "BOONE",
              "StateCode": "NC",
              "PostalCode": "28607",
              "Country": "US",
              "IsPrimary": true,
              "IsActive": true
            }
          ]
        }
      }
    ]
  },
  "isSuccess": true
}
```
