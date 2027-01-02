---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c25cd64af1ddc3d3412b60bb0610547a4e38f8321a2e23edcdb5193dc1641f9a
title: connectapi.RateLimitException
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v64.0/commerce-apex-reference/connectapi/RateLimitException.md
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
