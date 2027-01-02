---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8d74b2522ced2deb7b4a0c03a34bedfb9609cb3b45a023de720191ef8b66705
title: Get Started with the Field Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/salesforce-field-reference.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 196686a97545bb7b8c58a98dfc7676426e2ebf83e5cdf8266d0baa3b784ac812
products:
  - Salesforce Platform
---

# Get Started with the Field Reference

This guide lists important details for standard objects in Salesforce.

- All the fields (except the standard System fields such `Id`, `IsDeleted`, `LastModifedDate`, etc., which are described in [System Fields](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/system_fields.htm) in the _Object Reference_).
- The data type for each field.
- Any applicable size restrictions for each field.

Use this guide along with these other resources:

- The [Object Reference for the Salesforce Platform](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_concepts.htm), which provides the primary information about the objects and how they are used in the Salesforce APIs.
- Salesforce Help, which describes how the objects are used in the Salesforce user interface.

Depending on your org settings and Salesforce Edition, some of these objects and fields might not be available.

## Data Types

The data types in this guide are as follows.

**note:** Not all fields have information in every column. For example, a picklist field does not have a precision or scale.

### Field Label

How the field is displayed in the user interface in areas such as record detail pages, search results, and list views.

### API Field Name

The name of the field, as represented in the Salesforce APIs.

### Type

The data type of a field.

For more information, see [Primitive Data Types](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/primitive_data_types.htm) and [Field Types](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/field_types.htm) in the _Object Reference_.

### Digits

The maximum number of digits in the field.

### Length

The maximum number of characters in the field. For example, the Shipping Zip/Postal Code field on the Account object has a length of 20. You can't set it to a value longer than 20 characters.

### Precision

The maximum total number of digits in the number, including digits both to the left and right of the decimal point.

For example, 12345.67 has a precision of seven, five for the numbers to the left of the decimal place and two for the numbers to the right.

### Scale

The number of digits to the right of the decimal place. A scale of two means that two digits to the right of the decimal place are displayed.

## Terminology in the API versus the User Interface

Some places in the user interface, such as the New Custom Field screen, use different terminology. On that screen, **length** refers to the number of digits to the left of the decimal place and **decimal places** refers to the number of digits to the right.

![comparison of terms as used in the API and the UI](https://developer.salesforce.com/docs/media/field-reference/precision_and_scale.png)
