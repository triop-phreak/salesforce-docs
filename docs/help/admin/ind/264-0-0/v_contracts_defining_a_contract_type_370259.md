---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c981fb5a763989f1971084105234b66cb835d63c4c20ba8262e30d909fe5fc05
title: Defining a Contract Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_defining_a_contract_type_370259.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_defining_a_contract_type_370259.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40d1581bb788b5df699153cc9dfc7b61c691ad3b34b9865f8e5085ce714eec2f
description: "When you define a contract type, you configure it. When you create a contract that uses that contract type, the contract document inherits the configuration. You can configure the following options on the Contract Type object:"
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Defining a Contract Type

When you define a contract type, you configure it. When you create a contract that uses that contract type, the contract document inherits the configuration. You can configure the following options on the Contract Type object:

- The Contract State Model that defines the contract life cycle using Vlocity Actions
- DocuSign options, such as expiration period and branding information
- The Microsoft Word template to use when generating a contract document in Microsoft Word format
- Whether to generate the contract document when it is created
- The default document template to use when automatically generating a template
- Whether the automatically generated contract document is attached in Microsoft Word, PDF, or both
- The file naming convention for generated contract documents

To define a contract type:

1. Go to the Contract Types tab.
2. Click **New**.
    
    ![The New Contract Type page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/define_a_contract_type.jpg)
3. Enter a name for the contract type.
4. To define this contract type as the default contract type, select **Is Default**.
5. From the **Record Type Names** list, select the Contract Document records for which to allow the contract type, and then click the right arrow.
6. Click **Save**.