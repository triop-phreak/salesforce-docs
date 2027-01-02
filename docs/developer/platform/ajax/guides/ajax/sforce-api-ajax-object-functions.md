---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae26e2e79a1bd0e7df2a3af2118b769efa4d63d78f829b4d1c8463a4d76ffdc9
title: Object Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/ajax/guides/ajax/sforce-api-ajax-object-functions.md
canonical_url: https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-object-functions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 663f9bdd1f4721602166e7b91be9fe8d5e3366b2683085b00d07988b61b9dbaf
products:
  - Salesforce Platform
---

# Object Functions

Property values can be accessed directly or by using a generic `set` or `get` method.

-   A `get` function for each field in the object. For example, an Account object has a `get("Name")` function. This can be used instead of ` object.Field` (for example, `account.Name`).
-   A `set` function for each field in the object. For example, an Account object has a `set("Name)` function. This can be used instead of ` object.Field = value`.

## Examples

For example, you can get the value of the `Name` field from an Account using either of these methods:

-   `account.get("Name")`
-   `account.Name`
-   `account["Name"]`

You can set the value of the `Name` field from an Account using either of these methods:

-   `account.set("Name", "MyAccount");`
-   `account.Name = "MyAccount";`
-   `account["Name"]="MyAccount";`

**See Also**  


-   [Processing Results](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-results.md)

