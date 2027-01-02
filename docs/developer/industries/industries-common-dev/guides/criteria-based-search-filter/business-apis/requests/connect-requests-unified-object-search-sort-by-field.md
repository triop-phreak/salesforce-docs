---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bfe4271ba9df21435b695c8e5e486d8030f18261a7ee1c85663ca63c590ec48
title: Unified Object Search Sort By Field
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/criteria-based-search-filter/business-apis/requests/connect-requests-unified-object-search-sort-by-field.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-unified-object-search-sort-by-field.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2cc730d68ef9715aaa52d5ae68c34ef54b250c5c5a4930a96378d43690c61c5
products:
  - Industry Solutions
---

# Unified Object Search Sort By Field

Input representation of the unified object sort by field.

## Properties

| Name              | Type    | Description                                                                                                     | Required or Optional | Available Version |
| ----------------- | ------- | --------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `isSortAscending` | Boolean | Specifies if the search results are sorted in an ascending order (`true`) or not (`false`) for criteria fields. | Optional             | 58.0              |
| `sortFieldName`   | String  | Name of the field by which the user wants to sort search results.                                               | Required             | 58.0              |
