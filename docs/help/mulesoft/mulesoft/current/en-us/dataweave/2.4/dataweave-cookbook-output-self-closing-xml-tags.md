---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 430e19a1d81e3c7a9a5fa7ae33b6be74024c5c526a7df160451b2a84f5c1fcf1
title: Output Self-closing XML Tags
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dataweave-cookbook-output-self-closing-xml-tags.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dataweave-cookbook-output-self-closing-xml-tags
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 75edbda7819462b9e75c83f2a667b95f5888b89e475a0ea50cf60e59159c3d82
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
---
product: DataWeave
version: 2.4
keywords: studio, anypoint, transform, transformer, format, xml, metadata, dataweave, data weave, datamapper, dwl, dfl, dw, output structure, input structure, map, mapping
---

# Output Self-closing XML Tags

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

For XML, DataWeave by default outputs every value within an opening and closing tag, even if the tag
contains no value (for example, `<element2></element2>`).

To output empty tags as a self-closing XML element (for example, `<element2/>`), you can set the
`inlineCloseOn="empty"` output directive in the DataWeave header.

DataWeave Script:

```dataweave
%dw 2.0
output application/xml inlineCloseOn="empty"
---
payload
```

Input JSON Payload:

```json
{
  "customer": {
    "userName": "John Doe",
    "password": {},
    "status": "active",
    "lastLogin": {}
  }
}
```

Output XML:

```xml
<?xml version='1.0' encoding='UTF-8'?>
<customer>
  <userName>John Doe</userName>
  <password/>
  <status>active</status>
  <lastLogin/>
</customer>
```

## Related Examples

- [Insert an Attribute into an XML Tag](https://docs.mulesoft.com/dataweave/2.4/dataweave-cookbook-insert-attribute)

- [Remove Specified XML Attributes](https://docs.mulesoft.com/dataweave/2.4/dataweave-cookbook-remove-certain-xml-attributes)

- [Include XML Namespaces](https://docs.mulesoft.com/dataweave/2.4/dataweave-cookbook-include-xml-namespaces)

## See Also

- [DataWeave Selectors](https://docs.mulesoft.com/dataweave/2.4/dataweave-selectors)

- [DataWeave Cookbook](https://docs.mulesoft.com/dataweave/2.4/dataweave-cookbook)
