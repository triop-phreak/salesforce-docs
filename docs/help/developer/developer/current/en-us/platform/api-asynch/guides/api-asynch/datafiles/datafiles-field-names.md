---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a09015c03cfc2d8b651369e6c0c2ae7dc66047a4302cce653691e9773597d09c
title: Find Field Names
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/datafiles/datafiles-field-names.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-field-names.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bee7b688a8179ddcdf2fb5ea6f5a3f0e7235f8dd456118f82976bf2e039be15
products:
  - Salesforce Platform
---

# Find Field Names

After you set up your client, you can build client applications that use the Bulk API. Use the following sample to create a client application. Each section steps through part of the code. The complete sample is included at the end.

You can:

-   Use the [`describeSObjects()`](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_describesobjects.htm) call in the *SOAP API Developer Guide*, or the [`sObject Describe`](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_sobject_describe.htm) resource in the *REST API Developer Guide*.
-   Use Salesforce Setup.
-   Look up the object in [Object Reference](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm), which lists the field names, types, and descriptions by object.

## Use Salesforce Setup to Find Field names

To find an object’s field name in Salesforce Setup:

1.  From **Setup**, in the **Quick Find** box, enter `Object Manager`. Click **Object Manager**.
2.  Click on the object in the list.
3.  From the object’s management settings, click on **Fields & Relationships**.
4.  Click the field under `Field Label` to find the field name.

For a standard field, use the `Field Name` value as the field column header in your CSV file.

For a custom field, use the `API Name` value as the field column header in a CSV file or the field name identifier in an XML or JSON file. (To find the API Name, click the field name.)

**See Also**  


-   [*Salesforce Help*: Find Object Management Settings](https://help.salesforce.com/HTViewHelpDoc?id=extend_click_find_objectmgmt_parent.htm)

