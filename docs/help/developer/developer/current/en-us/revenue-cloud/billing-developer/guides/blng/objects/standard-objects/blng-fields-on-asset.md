---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d09955fec6cdf87430a00624615024deb84d66971aa5c93c4db8244f884325f
title: Billing Fields on Asset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/objects/standard-objects/blng-fields-on-asset.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng-fields-on-asset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51ee6b43acf4a8a2d608296ab3a695ae387d2e94fc7b84d68f0072ba00bee361
products:
  - Salesforce Billing
---

# Billing Fields on Asset

Standard and custom fields extend the standard Asset object for use in Billing to represent information about assets.

## `blng__InvoiceLineBalanceUpdated__c`

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The date and time when balances of the invoice lines related to the asset were last updated.

## `blng__InvoiceLineBalance__c`

**Type:** currency

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The sum of balances on all the posted invoice lines related to the asset.

**See Also**  


-   [*Object Reference for the Salesforce Platform*: Asset](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_asset.htm)

