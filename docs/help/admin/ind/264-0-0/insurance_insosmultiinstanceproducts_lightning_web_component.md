---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f9628601c8f343bd931b7822327e17db8ec7ce5c725b13ba1fa2a1ef8a7bce2
title: insOsMultiInstanceProducts Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insosmultiinstanceproducts_lightning_web_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insosmultiinstanceproducts_lightning_web_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbac1a82302d9e5c47a870507e93e1aa336007a0a5ad8f85f43a29ffc9a2e440
description: The insOsMultiInstanceProducts Lightning web component is an enhanced version of the insOsMultiGrandchildrenProduct Lightning web component with the enableEdit option to edit insured item attributes. This component displays product information in OmniScripts that offer quote and policy purchase flows for insurance products that are multi-instance and include insured products and insured parties.
products:
  - Insurance
release: "264"
---
# insOsMultiInstanceProducts Lightning Web Component

The insOsMultiInstanceProducts Lightning web component is an enhanced version of the insOsMultiGrandchildrenProduct Lightning web component with the enableEdit option to edit insured item attributes. This component displays product information in OmniScripts that offer quote and policy purchase flows for insurance products that are multi-instance and include insured products and insured parties.

This Lightning web component helps users configure complex commercial quotes with multi-level insured item relationships and coverages. For example, a product structure with:

- Commercial Root (1)
- Commercial Root coverages such as "Valuables" (2)
- Location insured item (3)
- Location coverages such as "Hazard" (4)
- Building insured item (5)
- Building coverages such as "Earthquake" and "Wildfire" (6)

![Commercial product structure on the Quote page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/j-l/lwc_commquote_grandchildcovs.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note For the most complex product structures, the insOsMultiInstanceProducts Lightning web component supports coverages for the lowest-level insured item record types, not the lowest-level insured party record types. For example, in a Commercial Auto product with multiple levels of insured items, where a driver is the lowest-level insured party, insOsMultiInstanceProducts doesn't support coverage for the driver.

Use insOsMultiInstanceProducts along with insOsMultiInstanceChildProducts to build commercial quote flows for products with two levels of insured items, and coverages for the second level of insured items.

If root products are configured with multiple insured items, the insOsMultiInstanceProducts Lightning web component shows all the insured items even if they're not included in `userInputs` passed from `InsProductService:getRatedProducts`. This design makes it easier to add optional insured items in the user interface. If customers want to prevent optional insured items from appearing, they can use an Integration Procedure or Omnistudio Data Mapper to filter them out of the product JSON.