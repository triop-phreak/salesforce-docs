---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16a889305e02c0fd6700385e614d3ff6c73635a154b0e3fbfd58cc489fdd8188
title: Field and Type Differences in Salesforce Apps and APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/guides/field-info/api-ui-datatype-map.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/guide/api-ui-datatype-map.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44d68156bc1e374f1aae940221896253ae953aae6f2392495fbae48ff0339168
products:
  - Salesforce Platform
---

# Field and Type Differences in Salesforce Apps and APIs

Generally, API data types and field types in the user interface have the same names. For example, a date field is represented by a date data type in the API. However, some field types are represented differently depending on whether you inspect an object via the API or the user interface. This table contains the mapping for field types and data types that are different.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

| API Data Type  | Corresponding Field Types in the User Interface                                                                                                                                                                                                   |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ID             | Lookup relationship, master-detail relationship                                                                                                                                                                                                   |
| string         | Auto number, email, phone, picklist, multi-select picklist, text, text area, long text area, rich text area, data category group reference, and URL. Different maximum lengths are specified in the WSDL for text, text area, and long text area. |
| boolean        | Checkbox                                                                                                                                                                                                                                          |
| double         | Currency, formula, number, percent, and roll-up summary                                                                                                                                                                                           |
| Varies by type | When formula fields are created in the user interface, a type must be specified. This type corresponds to the API data type of the same name: currency, date, date/time, number, percent, or text.                                                |

All other fields that you can create in the user interface fall into one of these categories.

- The field isn’t available in both the user interface and the API. For example, the BusinessHours object has fields of API data type time, but you can’t create a custom field of this type.
- Field types are the same as their corresponding API data type. For example, if you create a date field in the user interface, that field is the date data type in the API.

Additionally, the user interface allows you to change the labels on some fields and tabs. Although you can’t relabel fields or tabs using the API, you can retrieve the current values. To do so, issue a `describeSObjects()` call and inspect the label field of the returned DescribeSObjectResult.

For more information about API data types, see [Primitive Data Types](https://developer.salesforce.com/docs/platform/object-reference/guide/primitive-data-types.md) and [Field Types](https://developer.salesforce.com/docs/platform/object-reference/guide/field-types.md).
