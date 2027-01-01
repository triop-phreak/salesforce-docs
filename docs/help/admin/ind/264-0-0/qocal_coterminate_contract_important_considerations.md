---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e23e0ebcc99bdc8b9c0a8eb67ddec870862474665fd22da94d09d389f542a84
title: Considerations for Contract Cotermination
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_coterminate_contract_important_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_coterminate_contract_important_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97001ed1d6b16d337447faa17d06f68a4e73d7e5bdf4deb3bcb3ae620b5e2d6f
description: Review the limitations and requirements for aligning subscription end dates with contract end dates to ensure successful sales and renewal processes. Reference these specifics when you build or troubleshoot transactions that use cotermination.
products:
  - Revenue Cloud
release: "264"
---
# Considerations for Contract Cotermination

Review the limitations and requirements for aligning subscription end dates with contract end dates to ensure successful sales and renewal processes. Reference these specifics when you build or troubleshoot transactions that use cotermination.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

## Ramped Products Limitations

The following restrictions apply when you use cotermination with ramped products:

- Users can’t add ramped products to a quote or order that references a contract with the cotermination flag set to True.
- Assetization generates an error when an order attempts to assetize both a cotermed contract and ramped products.