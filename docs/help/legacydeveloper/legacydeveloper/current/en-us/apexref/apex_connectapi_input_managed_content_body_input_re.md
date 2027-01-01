---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 9c542c5a8ea55b4d0d0f6126b82cdbc596e0d9156305df26b38482f6a264e6bc
title: ConnectApi.ManagedContentBodyInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_managed_content_body_input_re.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_managed_content_body_input_re.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6986a96ce5640bf8f5ad3f5a5dff8f84cf0e4e79f86b45a311f06bf48ae2e52c
description: Input representation for the body of a piece of managed content.
---
# ConnectApi.ManagedContentBodyInput

Input representation for the body of a piece of managed content.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| nodeMap | Object | Body of the managed content version. The format must be Map<String, Object> , where map values are either primitive values like String, Integer, Double, Boolean, or another Map<String, Object>. | Required | 60.0 |

#### See Also

- [ConnectApi.ManagedContentDocumentInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_managed_content.htm "Input representation for a piece of managed content.")
- [ConnectApi.ManagedContentVariantUpdateInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_managed_content_variant_update.htm "Input representation for replacing a managed content variant.")