---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 786314546bf52b9b48ff656ec110a36bfed75e9c7361cfac4ada899ca750cea4
title: Required Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/guides/field-info/required-fields.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/guide/required-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0fde9dfa9246541b48fcd366a97554f1bbbdddc76afd8d07d95899a444e4b1a8
products:
  - Salesforce Platform
---

# Required Fields

Required fields must have a non-`null` value. This rule affects the create and update calls:

- In a create call, the system automatically populates the data for certain required fields (such as system fields and the object ID fields). Similarly, if a required field has a default value (its `defaultedOnCreate attribute` is set to `true`, then the system implicitly assigns a value for this field when the object is created, even if a value for this field is not explicitly passed in on the create call. For all other required fields, such as ID fields that are analogous to foreign keys in SQL, a client application must explicitly assign a value when the object is created (it cannot be `null`).
- In updates, a required field cannot be set to `null`, and many required fields can’t be changed.

Any field not specified as required in the object description is optional, that is, it can be `null` when updated or created.

Some required fields for some objects require special handling.
