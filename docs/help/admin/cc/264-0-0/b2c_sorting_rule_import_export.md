---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ff0cbc0ed1edf237720b6dc64275178d5b095eb07c964de2d29b188af8d36ff
title: Sorting Rule Import/Export in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_sorting_rule_import_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_sorting_rule_import_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a35494fa34cd0dd21cfc4d5c8be69d4a9577c6c170b5b80393a9ae12fbbf276
description: The sort.xsd schema defines sorting rules, dynamic attributes, and sorting options.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Sorting Rule Import/Export in B2C Commerce

The sort.xsd schema defines sorting rules, dynamic attributes, and sorting options.

## Validation

Sorting rule import applies both schema validation on the XML and logical validation during the import process. The following conditions cause a <dynamic-attribute>, <sorting-rule>, <rule-context>, or <storefront-option> element to be skipped, or generate a warning message, in the import log.

The following error conditions result in a <dynamic-attribute> or <sorting-rule> element being skipped, and an error message appearing in the import log:

- An attribute-id attribute value for a <sort-by-product>, <sort-by-product-active-data>, or <sort-by-product-availability-model> element doesn't refer to the ID of a known attribute for the corresponding system object type
- An attribute-id attribute value refers to the ID of an attribute of an unsupported attribute type, for example, password.

The following error conditions result in a <sorting-rule> element being skipped, and an error message shown in the import log:

- An attribute-id attribute value for a <sort-by-dynamic-attribute> element doesn't refer to the ID of a known dynamic attribute.

The following error conditions result in a warning message shown in the import log:

- A <sorting-attribute> element has an include-text-relevance XML attribute that isn't supported for its type, such as <sort-by-text-relevance>.
- A <sorting-attribute> element doesn’t have an include-text-relevance XML attribute that is supported for its type, such as <sort-by-dynamic-attribute>.

If text relevance isn’t specified in the XML for a sorting attribute of a type that supports it, no default text relevance is specified.

The following error conditions result in a <rule-context> element being skipped, and an error message shown in the import log:

- The rule-id attribute value doesn't refer to the ID of a sorting rule for the site.
- The category-id attribute of the <category> element doesn't refer to the ID of a category in the catalog assigned to the site.

The following error conditions result in a <storefront-option> element being skipped, and an error message shown in the import log:

- The rule-id attribute value doesn't refer to the ID of a sorting rule for the site.