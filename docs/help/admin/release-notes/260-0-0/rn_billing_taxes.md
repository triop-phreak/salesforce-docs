---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e25f2141ab8da30670d2fcb4b121261fe7456a400311c5cc63b8f80a913363ac
title: Tax Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_billing_taxes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_taxes.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b2efd44902910c97d8b9023caf9f0ae66e1df5c10f3986258d0442edc23e9bb
description: Maintain financial accuracy by canceling and voiding credit memos and by supporting regional requirements with tax identifiers, tax codes, and header-level tax totals.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Tax Management

Maintain financial accuracy by canceling and voiding credit memos and by supporting regional requirements with tax identifiers, tax codes, and header-level tax totals.

- **[Maintain Tax Compliance with Credit Memo Voiding and Recovery](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_credit_memo_recovery_void.htm&release=260&type=5)**  
    Improve financial accuracy by recovering credit memos that are in error or pending states. You can also void posted credit memos and automatically create debit memos for them.
- **[Calculate Precise Tax for Products with Enhanced Tax Treatment Item Resolution](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_tax_treatment_item_resolution.htm&release=260&type=5)**  
    Achieve greater flexibility when calculating taxes for different products across legal entities. Use tax treatment items within a tax treatment to assign specific tax codes to each product, supporting countries that require product-specific tax codes.
- **[Support Regional Tax Compliance by Capturing Header-Level Tax Totals](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_capture_taxes_at_header.htm&release=260&type=5)**  
    Add efficiency to tax reporting by adding flexibility to your existing tax strategy. Prevent rounding discrepancies that can occur on transactions with thousands of tax lines. Capture overall tax totals in the transaction header while preserving detailed calculations at the line level.
- **[Calculate Taxes with the Standard Tax Engine](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_implement_standard_tax_engine.htm&release=260&type=5)**  
    Configure and apply taxes directly in the Billing app with the standard built-in tax engine for simple tax use cases. Capture multiple tax rates, set tax effective dates, and configure the priority of tax calculation.
- **[Meet Tax Compliance by Capturing Tax Identification Details](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_tax_identification_details.htm&release=260&type=5)**  
    Meet regional compliance regulations by using tax identifiers and other tax details on the billing account. Send this information automatically to tax engines when using our tax interface to support tax compliance.