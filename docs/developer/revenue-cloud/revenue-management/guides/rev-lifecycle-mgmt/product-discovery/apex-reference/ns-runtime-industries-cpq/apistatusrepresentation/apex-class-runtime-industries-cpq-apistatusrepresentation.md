---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35b9a3d184307d7b9d98077e5a668d85402156e3062eb1276de2540dc152dbb4
title: ApiStatusRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/apistatusrepresentation/apex-class-runtime-industries-cpq-apistatusrepresentation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-apistatusrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be2c3a4f521c83d54a20ad1ad72889e05f5f03e1d7278900224052799437a060
products:
  - Revenue Cloud
---

# ApiStatusRepresentation Class

Stores details of the API request such as execution messages, status code, and status message.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[ApiStatusRepresentation Properties](#apistatusrepresentation-properties)**  


    Contains properties to include the API response details.


## ApiStatusRepresentation Properties

Contains properties to include the API response details.

The `ApiStatusRepresentation` class includes these properties.

-   **[messages](#messages)**  


    Get the status messages of the API execution.

-   **[statusCode](#statuscode)**  


    Get the status code of the API execution.

-   **[statusMessage](#statusmessage)**  


    Get the display label for the API status.


### `messages`

Get the status messages of the API execution.

#### Signature

`public List<ConnectApi.CpqMessageOutputRepresentation> messages {get; set;}`



#### Property Value

Type: List\<ConnectApi.CpqMessageOutputRepresentation>

### `statusCode`

Get the status code of the API execution.

#### Signature

`public String statusCode {get; set;}`



#### Property Value

Type: String

### `statusMessage`

Get the display label for the API status.

#### Signature

`public String statusMessage {get; set;}`



#### Property Value

Type: String

