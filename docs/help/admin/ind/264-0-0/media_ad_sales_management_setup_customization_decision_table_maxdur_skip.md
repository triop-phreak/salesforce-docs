---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19361f2234d1b9face83a392c4f46c06026703ce783b869ae06a9e95ad02948a
title: Customize Decision Tables to Set Maximum Duration and Skippability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_customization_decision_table_maxdur_skip.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_decision_table_maxdur_skip.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e49a77fa3709a567b8b013e827297527edd496e9a44eef0d9987ae981128370b
description: Update the ASM Draft FieldConfig Rules and ASM Draft Amend FieldConfig Rules lookup tables to limit the visibility of the Max Duration and Skippable to Video and Audio products.
products:
  - Media
release: "264"
---
# Customize Decision Tables to Set Maximum Duration and Skippability

Update the ASM Draft FieldConfig Rules and ASM Draft Amend FieldConfig Rules lookup tables to limit the visibility of the Max Duration and Skippable to Video and Audio products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Growth or Media Cloud - Advanced</td></tr></tbody></table>

To ensure the MaxDuration and Skippable fields are conditionally rendered, identify all existing rows where the product classification isn’t Video or Audio. Mark those fields as hidden. For rows where the product classification is Video or Audio, either update existing rows or insert new ones to make sure that the MaxDuration and Skippable fields aren’t hidden. Apply these rules across all necessary values of the DerivedLineItemTag column.

      
| Product Family | Derived Line Item tag | PRODUCT CLASSIFICATION | Configuration Key | Read-Only Fields | Required Fields | Hidden Fields |
| --- | --- | --- | --- | --- | --- | --- |
| Digital | Static Simple Product | Digital Non Media | sidepanel-lineitemdetails |   |   | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice, AdQuoteLine.MaxDuration, AdQuoteLine.Skippable |
| Digital | Static Bundled Product | Digital Non Media | sidepanel-lineitemdetails |   |   | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice, AdQuoteLine.MaxDuration, AdQuoteLine.Skippable |
| Digital | Static Child Simple Product | Digital Non Media | sidepanel-lineitemdetails |   |   | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice, AdQuoteLine.MaxDuration, AdQuoteLine.Skippable |
| Digital | Static Child Bundled Product | Digital Non Media | sidepanel-lineitemdetails |   |   | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice, AdQuoteLine.MaxDuration, AdQuoteLine.Skippable |
| Digital | Static Grandchild Simple Product | Digital Non Media | sidepanel-lineitemdetails |   |   | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice, AdQuoteLine.MaxDuration, AdQuoteLine.Skippable |
| Digital | Configurable Simple Product | Digital Non Media | sidepanel-lineitemdetails |   |   | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice, AdQuoteLine.MaxDuration, AdQuoteLine.Skippable |
| Digital | Configurable Bundled Product | Digital Non Media | sidepanel-lineitemdetails |   |   | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice, AdQuoteLine.MaxDuration, AdQuoteLine.Skippable |
| Digital | Configurable Child Simple Product | Digital Non Media | sidepanel-lineitemdetails |   |   | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice, AdQuoteLine.MaxDuration, AdQuoteLine.Skippable |
| Digital | Configurable Child Bundled Product | Digital Non Media | sidepanel-lineitemdetails |   |   | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice, AdQuoteLine.MaxDuration, AdQuoteLine.Skippable |
| Digital | Configurable Grandchild Simple Product | Digital Non Media | sidepanel-lineitemdetails |   |   | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice, AdQuoteLine.MaxDuration, AdQuoteLine.Skippable |
| Digital | Configurable Simple Product | Video | sidepanel-lineitemdetails |   |   |   |
| Digital | Configurable Simple Product | Audio | sidepanel-lineitemdetails |   |   |   |