---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6be21b94a5fdf9e36c319187122807afca3beb3440540bc784c2550daccb4fdd
title: Data Types in AJAX Toolkit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/ajax/guides/ajax/sforce-api-ajax-datatypes.md
canonical_url: https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-datatypes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c89ffeba6a367754f500c99d18c49a6f86849a7f75b7341a477e8b1d7bee45d
products:
  - Salesforce Platform
---

# Data Types in AJAX Toolkit

The AJAX Toolkit returns all data as strings. If needed, you can convert the data into an appropriate datatype by using one of the functions supplied with the returned object.

-   `getDate` maps dates to JavaScript Date.
-   `getDateTime` maps dateTime values to JavaScript Date.
-   `getInt` maps integer values to JavaScript Int.
-   `getFloat` maps float values to JavaScript Float.
-   `getBoolean` maps boolean values to JavaScript Boolean.
-   `getArray` retrieves arrays of values.
-   `getBase64Binary` returns the decoded value of a Base64 binary encoded string. This is typically used for working with documents and attachments. See [Working with Base64 Binary Encoded Strings](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-base64issue.md) for more information.

If you request a field whose value is null in a query, the returned value will be null. If you do not request a field, whether the value is null or not, the value is not returned, and is therefore undefined.

