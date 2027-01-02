---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa5faa619f7c97ce5d270bc9b017ab64680d46409939ec03ae96b785c0f709bf
title: Promotion.TacticRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tpm-promotion-tacticrecord/tpm-promotiontacticrecord.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-promotiontacticrecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36ea2c18930769c092a14858825a470562a1e9e889f83677eae82836d29c1a54
products:
  - Consumer Goods
---

# Promotion.TacticRecord

This APEX class provides a wrapper to Promotion Tactic SObject Records. Each instance wraps an SObject Record related to the parent TPM_Promotion and provide methods to manipulate them in order to flag them for insertion or deletion. It also provides methods to extract the underlying SObject records so updates can be made.

## Namespace

`cgcloud`

-   **[TPM_Promotion.TacticRecord Methods](#tpm_promotiontacticrecord-methods)**  


## TPM_Promotion.TacticRecord Methods

The following are methods for `TPM_Promotion.TacticRecord`.

-   **[global Set\<Id\> getEffectiveBrands](#global-setid-geteffectivebrands)**  


    Returns the read only list of effective brands of the tactic.

-   **[global Set\<Id\> getEffectiveCategories](#global-setid-geteffectivecategories)**  


    Returns the read only list of effective categories of the tactic.

-   **[global TPM_ProductFilter getProductFilter](#global-tpm_productfilter-getproductfilter)**  


    Returns the Product filter of the tactic.


### global Set\<Id> getEffectiveBrands

Returns the read only list of effective brands of the tactic.

#### API Version

55

#### Signature

`global Set<Id> getEffectiveBrands()`

### global Set\<Id> getEffectiveCategories

Returns the read only list of effective categories of the tactic.

#### API Version

55

#### Signature

`global Set<Id> getEffectiveCategories()`

### global TPM_ProductFilter getProductFilter

Returns the Product filter of the tactic.

#### API Version

55

#### Signature

`global TPM_ProductFilter getProductFilter()`

