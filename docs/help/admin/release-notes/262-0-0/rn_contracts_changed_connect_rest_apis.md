---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce3f48e3b41b45ad634009e26300c29b372f978682e18d84bd5ab50dab3d7266
title: Changed Connect REST APIs in Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_contracts_changed_connect_rest_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_contracts_changed_connect_rest_apis.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb5f937a6e32cec20e96a94960910087c1dfb30fe6e3c337e4cdaea7a629bcd3
description: Configure document templates with a context transformation name and specify additional input for extraction context mappings. Use the response to verify the input used during extraction.
products:
  - Cross Cloud
release: "262"
---
# Changed Connect REST APIs in Salesforce Contracts

Configure document templates with a context transformation name and specify additional input for extraction context mappings. Use the response to verify the input used during extraction.

## Changed Connect REST API Request Bodies

Document Template Request

This request body has this new property.

- `contextTransformationName`—Specifies the context transformation name used to transform data for the Context Service token mapping type.

Document Template Update Input

This request body has this new property.

- `contextTransformationName`—Specifies the context transformation name used to transform data for the Context Service token mapping type.

Extraction Context Use Case Mapping Input

This request body has this new property.

- `additionalUseCaseInput`—Specifies additional data for the extraction template, such as the selected `llmModel`, and descriptions for `clauseName` and `clauseText`.

## Changed Connect REST API Response Body

Extraction Context Use Case Mapping

This response body has this new property.

- `additionalUseCaseInput`—Contains additional data for the extraction template, such as the selected `llmModel`, and descriptions for `clauseName` and `clauseText`.

#### See Also

- [_Revenue Cloud Developer Guide_: Salesforce Contracts Resources](https://developer.salesforce.com/docs/atlas.en-us.clm_developer_guide.meta/clm_developer_guide/connect_resources_contracts_resources.htm)