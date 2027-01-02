---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f64711d4be23caddbe20df59acf880813a15628ad2beecc4f997c6a0aa2017c
title: Get Records Using sObject Rows by External ID
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-sobject-upsert-get.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-upsert-get.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a88277510bd750825d1f739c5505004fdf3fb841c16efda80db7fa8cba82dce1
products:
  - Salesforce Platform
---

# Get Records Using sObject Rows by External ID

Retrieves a record based on the value of the specified external ID field.

**note:** For security reasons, some Top Level Domains (TLD) can conflict with certain file format extensions. Adjust your implementation to work around such cases.

For example, using an email address, such as `example@email.inc`, as the External ID returns a “404 not found” error.

There are several workarounds to handle conflicting TLDs.

-   Use a different External ID field.
-   Create a new External ID field that is the same as the email field and replace the "." with an "\_" to handle this case.
-   Run a query for emails ending in ".inc" to retrieve the record ID and use that for the upsert request.
-   Use SOAP API instead of REST API for upsert requests.
-   Accept the email as a query parameter instead of a path parameter by creating a custom Apex REST API. Use Apex to perform the upsert request.

## Syntax

**URI:** `/services/data/vXX.X/sobjects/sObject/fieldName/fieldValue`

**Formats:** JSON, XML

**HTTP Method:** GET

**Authentication:** `Authorization: Bearer token`

**Parameters:** None

## Example

For an example of retrieving a record based on an external ID, see [Get a Record Using an External ID](https://developer.salesforce.com/docs/platform/api-rest/do-me/using-resources-retrieve-with-externalid.md).

**See Also**  


-   [Object Reference for the Salesforce Platform](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/)

