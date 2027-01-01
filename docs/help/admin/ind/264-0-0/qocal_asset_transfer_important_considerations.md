---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66b3bf36821973b04e2b5cdd89e6301463f55b05898296f9f92c2dec33eded87
title: Asset Transfer Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_asset_transfer_important_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_asset_transfer_important_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e15744de48c86ee12b1e2ba4c22d85dc494fd682eaca729be12726445f301cc
description: Familiarize yourself with the requirements and limitations for moving assets between accounts to ensure data consistency and compliance. Reviewing these constraints helps you manage quantities, price books, and product types correctly during the transfer process.
products:
  - Revenue Cloud
release: "264"
---
# Asset Transfer Considerations

Familiarize yourself with the requirements and limitations for moving assets between accounts to ensure data consistency and compliance. Reviewing these constraints helps you manage quantities, price books, and product types correctly during the transfer process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

## Asset Transfer Requirements and Constraints

Review these critical rules before initiating an asset transfer.

- Quantity Synchronization: If you adjust the transfer quantity on one quote or order, manually update the destination quantity to keep them in sync. You change the line item quantity in the source order and then apply changes to the destination order.
- Configuration Limits: You can’t reconfigure bundles or change product attributes on the source quote or order during a transfer.
- Transaction Volume: Asset Transfer supports a maximum of 50 line items per transaction.
- Product Compatibility: The initial release of Asset Transfer doesn’t support transferring ramped assets or usage-based products.
- Asset Status: You can’t transfer an expired asset.
- Pricing Restrictions: You can’t use different price books for a transfer.
- Pricing Behavior: When you transfer an asset that uses last transaction pricing, the system creates one quote line detail on the target quote. The unit price and net unit price fields on the quote line item are blank because pricing is resolved through the quote detail line. This behavior is expected and doesn’t indicate a pricing error.
- API Behavior: The Transfer API is synchronous. Any issue during processing reverts the entire transaction.