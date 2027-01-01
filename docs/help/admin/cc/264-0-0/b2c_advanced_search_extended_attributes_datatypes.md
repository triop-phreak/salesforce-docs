---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 862cd34bdc740f1dd921e8c34b6bf1b0156a058b8ed11a6a18ca731b3b98d496
title: Advanced Search Extended Attributes Data Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_advanced_search_extended_attributes_datatypes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_advanced_search_extended_attributes_datatypes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0008536cff7718f1a42d9e02dfcdee7929948b94ca4b2db669340c2c6ae0942
description: When searching for B2C Commerce products, search by extended attributes.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Advanced Search Extended Attributes Data Types

When searching for B2C Commerce products, search by extended attributes.

This table shows the data types of extended attributes and their corresponding operator options:

 
| Extended Attribute Data Type | Operators Available |
| --- | --- |
| String, email, enum of string with single value (key or internal) | Equals, not equals, contains, starts with |
| String email, enum of string with single value (not key or not internal) | Equals, not equals, contains, starts with, exists, does not exist |
| Integer, double, date, datetime, enum of integer with single value (key or internal) | Equals, not equals, less than, greater than, less than or equal, greater than or equal |
| Integer, double, date, datetime, enum of integer with single value (not key or not internal) | Equals, not equals, less than, greater than, less or equal, greater than or equal, exists, does not exist |
| Boolean (key or internal) | Equals, not equals, exists, does not exist |
| Set of string, set of integer, set of double, enum of string, enum of integer with multiple values (key or internal) | Contains |
| Set of string, set of integer, set of double, enum of string, enum of integer with multiple values (not key and not internal) | Contains, exists, does not exist |

_Key or internal_ in the data type column refers to attributes that are either defined as key or internal. For example, if you’ve defined a custom attribute, the ID is automatically the key. System objects sometimes have attributes that are marked internal.

The value lists change dynamically depending on the selected attribute and operator combination.