---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd5a7582439458ad7925b813e8790d96e852b6f1d5b9d62c05cc9b6ef9f0811d
title: Compound Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/guides/field-info/compound-fields.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/guide/compound-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a9d7ef451da238ea4161d8fafc25d47b052326afec3982ad7f4c59cf22b3b73
products:
  - Salesforce Platform
---

# Compound Fields

Compound fields group together multiple elements of primitive data types, such as numbers or strings, to represent complex data types, such as a location or an address. Compound fields are an abstraction that can simplify application code that handles the values, leading to more concise, understandable code.

Address compound fields are available in the SOAP and REST APIs in API version 30.0 and later. Geolocation fields are available in the SOAP and REST APIs in API version 26.0 and later, with some limitations on SOAP for API versions below 30.0.

Compound fields are accessible as a single, structured field, or as individual component fields. The values contained within the compound field and the values in individual fields both map to the same underlying data stored in Salesforce; they always have identical values. Code that references individual component fields is unaffected by the new compound fields.

Compound fields are read-only. Changes are performed by writing to the individual component fields. This maintains a single, consistent method for performing updates, and avoids the possibility of conflicts. For example, if both the `BillingAddress` compound field and `BillingCity` individual component field were updated in the same API call, it would be unclear which value should be saved.

Compound fields are available only through the SOAP and REST APIs. Compound fields are described in both the Enterprise and Partner WSDLs. Update your WSDL to at least API 30.0 to access the new compound data types.
