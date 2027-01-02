---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7f4337e3bdd6969aa511d928ac261c9ba2e4e6184b6aa0ac29f3fae595b2815
title: Validating sObjects and Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/langcon/datatypes/langcon-apex-sobjects-field-validation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-sobjects-field-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f61549530066008b5699ae9b2f25a8568c2a4510b4716ac20e7540331fff252e
products:
  - Salesforce Platform
---

# Validating sObjects and Fields

When Apex code is parsed and validated, all sObject and field references are validated against actual object and field names, and a parse-time exception is thrown when an invalid name is used.

In addition, the Apex parser tracks the custom objects and fields that are used, both in the code's syntax as well as in embedded SOQL and SOSL statements. The platform prevents users from making the following types of modifications when those changes cause Apex code to become invalid:

- Changing a field or object name
- Converting from one data type to another
- Deleting a field or object
- Making certain organization-wide changes, such as record sharing, field history tracking, or record types
