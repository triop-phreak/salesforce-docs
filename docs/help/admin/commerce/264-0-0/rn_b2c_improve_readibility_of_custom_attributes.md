---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b3d001d43283d1f2759cb6c08512db96a19a06849455ec9652c88cc6693d245
title: Improve Readability for Exported Custom Attributes of Type Number
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_improve_readibility_of_custom_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_improve_readibility_of_custom_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6c8fcfebeff3171ece33e5f956d8613fac842d37c848730a99dd66643a9b353
description: Custom attributes of type number are exported to a xsd:double compatible format for XML exports. To better support use cases where xsd:decimal is assumed, B2C Commerce now exports values that are also compatible to xsd:decimal. This change supports a well-defined range of numbers that don’t need scientific notation. In terms of persistency/database the supported values are zero, as well as positive and negative fixed numbers with absolute values from 1.0E-130 to but don’t include 1.0E126. NaN, Infinity, and -Infinity aren’t supported.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Improve Readability for Exported Custom Attributes of Type Number

Custom attributes of type number are exported to a `xsd:double` compatible format for XML exports. To better support use cases where `xsd:decimal` is assumed, B2C Commerce now exports values that are also compatible to `xsd:decimal`. This change supports a well-defined range of numbers that don’t need scientific notation. In terms of persistency/database the supported values are zero, as well as positive and negative fixed numbers with absolute values from 1.0E-130 to but don’t include 1.0E126. NaN, Infinity, and -Infinity aren’t supported.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Numbers are exported using scientific notification when the absolute value of the number is lower than 0.1⁶ or greater or equal to 10²¹.