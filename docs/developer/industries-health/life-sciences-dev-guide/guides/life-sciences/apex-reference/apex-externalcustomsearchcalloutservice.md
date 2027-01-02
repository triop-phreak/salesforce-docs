---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea2ff61e0f49af94ee50d22e205ddb62eb8a107bc186770feeb94cfaf32380c3
title: ExternalCustomSearchCalloutService
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/apex-reference/apex-externalcustomsearchcalloutservice.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-externalcustomsearchcalloutservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cfc61e1ae8bf423d891485fa26d23a9dea6e3b74550e4e9f46693a52f30cfbbf
products:
  - Life Sciences
---

# ExternalCustomSearchCalloutService

`ExternalCustomSearchCalloutService` is a global Apex class that implements `industriesintegrationfwk.ProcessIntegrationProvider`. Search Before Create uses the class to search an external system for provider records and to download account information for a selected result.

Declare the class as `global` so the Industries Integration Framework can call it.

```apex
global with sharing class ExternalCustomSearchCalloutService implements industriesintegrationfwk.ProcessIntegrationProvider {
}
```

Search Before Create calls `executeCallout` and sets `requestGuid` to `Search` or `Download`.

- **[search](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-externalcustomsearchcalloutservice-search.md)**  


    Searches an external system for provider records.

- **[download](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-externalcustomsearchcalloutservice-download.md)**  


    Downloads provider account information from an external system.

## executeCallout

Runs the external system callout for a search or a download.

### Signature

`public industriesintegrationfwk.IntegrationCalloutResponse executeCallout(String requestGuid, String inputRecordId, String payload, Map<String, Object> attributes)`

### Parameters

- _requestGuid_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    Identifies the callout. Use `Search` or `Download` to route the request to the external endpoint.

- _inputRecordId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    ID of the record passed with the request.

- _payload_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    JSON request body to send to the external service.

- _attributes_

  - : Type: [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm)\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), Object>

    Integration service attributes and the values configured for the integration definition. Read a value with the attribute's developer name.

### Return Value

Type: `industriesintegrationfwk.IntegrationCalloutResponse`

Set the response code from the external system status code. Set the return value to the response body. For the response body that each `requestGuid` requires, see [search](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-externalcustomsearchcalloutservice-search.md) and [download](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-externalcustomsearchcalloutservice-download.md).

## getProviderAttributes

Returns the attributes that appear when you register this class on an integration definition.

### Signature

`public List<industriesintegrationfwk.ApexProviderAttr> getProviderAttributes()`

### Return Value

Type: [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<`industriesintegrationfwk.ApexProviderAttr`>

|Property|Example|Description|
|--------|-------|-----------|
|`masterLabel`|`Custom Search Named Credentials`|Label displayed for the attribute.|
|`developerName`|`Custom_Search_Named_Credentials`|Key used to read the value from the `attributes` map in `executeCallout`.|
|`defaultValue`|`EXT_SEARCH`|Value used when you don't enter a different value.|
|`isRequired`|`true`|When `true`, a value is required before the integration definition can be saved.|
|`dataType`|`String`|Expected data type: `String`, `Integer`, `Boolean`, or `Decimal`.|

### Example

```apex
private static final String NAMED_CREDENTIALS_KEY = 'Custom_Search_Named_Credentials';
private static final String LABEL = 'Custom Search Named Credentials';
private static final String DEFAULT_VAL = 'EXT_SEARCH';

public static final industriesintegrationfwk.ApexProviderAttr NAMED_CREDENTIAL_ATTRIBUTE =
    new industriesintegrationfwk.ApexProviderAttr(
        LABEL,
        NAMED_CREDENTIALS_KEY,
        DEFAULT_VAL,
        true,
        'String'
    );

public List<industriesintegrationfwk.ApexProviderAttr> getProviderAttributes() {
    return new List<industriesintegrationfwk.ApexProviderAttr>{
        NAMED_CREDENTIAL_ATTRIBUTE
    };
}
```
