---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 894b59fc8dd68926dbd3a23ee54c599e6e263413f9152a6fe16b0041e2899bc9
title: Product Qualification Rules for Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_product_qualification_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_product_qualification_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ebadcd59f65e2be0131f20c31e881aa7642c81cb8893b811e5030a6ac1ec31c
description: Define customer eligibility for products to ensure that users see only specific products in the product catalog. You can qualify or disqualify products on the basis of criteria such as location, account attributes, or age.
products:
  - Insurance
release: "264"
---
# Product Qualification Rules for Insurance

Define customer eligibility for products to ensure that users see only specific products in the product catalog. You can qualify or disqualify products on the basis of criteria such as location, account attributes, or age.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Digital Insurance Platform where Product Configuration is enabled with the Revenue Lifecycle Management add-on</td></tr></tbody></table>

By default, all products in the product catalog are qualified. Use qualification rules to specify the conditions based on which products and categories remain qualified or get disqualified. In Insurance, the eligibility rules determine the customer eligibility for insurance products and optional coverages.

The product is qualified when the product matches the specified qualification criteria. Use eligibility rules in the quote process to exclude insurance products and optional coverages that a potential customer doesn't qualify for. For example, for the US market, you can create an eligibility rule for a Medicare supplement insurance product that screens out anyone under the age of 65 years, so that the product is not offered to them.

- **[Set Up Product Qualification](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_qualification_rules.htm&release=264.0.0&type=5)**  
    To make sure your users browse only qualified products in product catalog, you must create context definitions and decision tables for Product Catalog Management, create qualification rules and qualification rule procedure, and then configure product discovery settings.

#### See Also

- [Considerations for Using Qualification Rules](https://help.salesforce.com/s/articleView?id=ind.product_catalog_qualification_rules.htm&language=en_US)