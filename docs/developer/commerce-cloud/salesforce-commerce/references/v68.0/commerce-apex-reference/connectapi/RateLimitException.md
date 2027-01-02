---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e18bd17ef98d25a1479041d812b3eca1837fcb807c077708baf4b37f5edc2be
title: connectapi.RateLimitException
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v68.0/commerce-apex-reference/connectapi/RateLimitException.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/RateLimitException.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20d8b80fbf4724b7c11cbfdadf4540894147efaf393a25725040971eb569c548
products:
  - B2B Commerce
---
# connectapi.RateLimitException

Indicates a customer exceeded the Connect rate limit while interacting with a resource.
Should only be constructable from SFDC code and should not be subclassable by customers.

## Constructors

### `public RateLimitException()`

### `public RateLimitException(String message)`

### `public RateLimitException(Exception innerException)`

### `public RateLimitException(String message, Exception innerException)`

### `public RateLimitException(String inErrorCode, String inMessage)`

---

## Methods

### `global getErrorCode()`

---
