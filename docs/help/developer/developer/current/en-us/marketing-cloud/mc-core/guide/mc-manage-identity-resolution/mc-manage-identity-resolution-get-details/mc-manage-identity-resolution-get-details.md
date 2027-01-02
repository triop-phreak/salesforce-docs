---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5a614d8159d30a289449f659b0062973689e874fc00e68e5def922249b039ff
title: Get Details of an Identity Resolution Ruleset for Marketing Cloud
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/guide/mc-manage-identity-resolution/mc-manage-identity-resolution-get-details/mc-manage-identity-resolution-get-details.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-identity-resolution-get-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d08feb9dbd4acc44f482212f19fe1b1f8f3e2c2b9ceee4fc1894943cda1c151c
products:
  - Marketing Cloud Next
---
# Get Details of an Identity Resolution Ruleset for Marketing Cloud

Retrieve information about a data resolution ruleset using the [Data 360 Identity Resolution Ruleset](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_cdp_ssot_identity_resolution.htm) endpoint in Connect API.

## Prerequisite

Before you send a request to Connect API, obtain a bearer token. For more information, see [Connect to REST-based APIs](https://developer.salesforce.com/docs/marketing/mc-connect-apis/mc-connect-apis-rest.md).

## Send the Request

To retrieve information about an identity resolution ruleset, send a GET request to the `/services/data/{apiVersion}/ssot/identity-resolutions/{identityResolutionId}` endpoint, where `{identityResolutionId}` is the unique ID of the ruleset.

```
GET /services/data/{apiVersion}/ssot/identity-resolutions/{identityResolutionId} HTTP/1.1
Host: YOUR_SUBDOMAIN.my.salesforce.com
Content-Type: application/json
Authorization: Bearer YOUR_BEARER_TOKEN
```

If the request is successful, the response body contains details of the ruleset.

```json
{
  "anonymousUnifiedProfiles": 0,
  "configurationType": "individual",
  "consolidationRate": 0.0,
  "dataSpaceName": "default",
  "doesRunAutomatically": true,
  "id": "1ir1Q0000004CKHQA2",
  "knownUnifiedProfiles": 15,
  "label": "My Ruleset",
  "lastJobCompleted": "2024-02-03T01:53:36.000Z",
  "lastJobStatus": "SKIPPED",
  "matchRules": [
    {
      "criteria": [
        {
          "caseSensitiveMatch": false,
          "entityName": "ssot__Individual__dlm",
          "fieldName": "ssot__FirstName__c",
          "matchMethodType": "fuzzy",
          "shouldMatchOnBlank": false
        },
        {
          "caseSensitiveMatch": false,
          "entityName": "ssot__Individual__dlm",
          "fieldName": "ssot__LastName__c",
          "matchMethodType": "exact",
          "shouldMatchOnBlank": false
        },
        {
          "caseSensitiveMatch": false,
          "entityName": "ssot__ContactPointEmail__dlm",
          "fieldName": "ssot__EmailAddress__c",
          "matchMethodType": "exactnormalized",
          "shouldMatchOnBlank": false
        }
      ],
      "label": "My Ruleset"
    }
  ],
  "matchedSourceProfiles": 0,
  "objectApiName": "Individual",
  "reconciliationRules": [
    {
      "entityName": "ssot__Individual__dlm",
      "fields": [],
      "linkDmoName": "IndividualIdentityLink__dlm",
      "ruleType": "lastupdated",
      "shouldIgnoreEmptyValue": true,
      "sources": [],
      "unifiedDmoName": "UnifiedIndividual__dlm"
    },
    {
      "entityName": "ssot__ContactPointEmail__dlm",
      "fields": [],
      "linkDmoName": "ContactPointEmailIdentityLink__dlm",
      "ruleType": "mostfrequent",
      "shouldIgnoreEmptyValue": true,
      "sources": [],
      "unifiedDmoName": "UnifiedContactPointEmail__dlm"
    },
    {
      "entityName": "ssot__ContactPointAddress__dlm",
      "fields": [],
      "linkDmoName": "ContactPointAddressIdentityLink__dlm",
      "ruleType": "mostfrequent",
      "shouldIgnoreEmptyValue": true,
      "sources": [],
      "unifiedDmoName": "UnifiedContactPointAddress__dlm"
    }
  ],
  "rulesetStatus": "PUBLISHED",
  "sourceProfiles": 15,
  "totalUnifiedProfiles": 15
}
```
