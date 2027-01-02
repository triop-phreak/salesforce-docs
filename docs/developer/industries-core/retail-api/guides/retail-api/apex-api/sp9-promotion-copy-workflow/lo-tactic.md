---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abf60de89c2c4b33702ba3b7f4de96751d0485f1837dad4bac873ec5b31c24ae
title: TPM_Promotion.Tactic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/sp9-promotion-copy-workflow/lo-tactic.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/lo-tactic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16127d25de34aba100c6dd577dd3548e429a383306180d60dfc0d526abb4c97b
products:
  - Consumer Goods
---

# TPM_Promotion.Tactic

## resetTactic2

-   Description: Resets the Tactic structure in order to be inserted as a new one.
-   Classname: Promotion2BoApiCopyCoreWorkflowSteps
-   Method: `resetTactic`

## manageTacticProductFilterCopy2

-   Description: Removes the product filter products that are no longer valid for the period.
-   Classname: Promotion2BoApiCopyCoreWorkflowSteps
-   Method: `manageTacticProductFilterCopy`

If promotion template does not have products as copied components, the `Filter Criteria `is empty. This rule filters the `Product Filter Criteria` by removing products that are no longer valid for the promotion period.

