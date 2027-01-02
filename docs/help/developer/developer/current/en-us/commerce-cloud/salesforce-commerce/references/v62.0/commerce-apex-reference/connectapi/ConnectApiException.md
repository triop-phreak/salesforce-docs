---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b841965c4116b4c78d7ab972bf252fab2e689ae0469f56e28f86fa849d1383bd
title: connectapi.ConnectApiException
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/connectapi/ConnectApiException.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ConnectApiException.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5289f25fdb9bc4779606afbce23f0834f9afd0406834b6b19cdcb30229c6ec97
products:
  - B2B Commerce
---
# connectapi.ConnectApiException

Indicates a customer error occurred while interacting with a resource.
Should only be constructable from SFDC code and should not be subclassable by customers.

## Constructors

### `public ConnectApiException()`

### `public ConnectApiException(String message)`

### `public ConnectApiException(Exception innerException)`

### `public ConnectApiException(String message, Exception innerException)`

### `public ConnectApiException(String inErrorCode, String inMessage)`

---

## Methods

### `global getErrorCode()`

---
