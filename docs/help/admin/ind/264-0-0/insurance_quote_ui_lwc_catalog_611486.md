---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f53c25c2a82013ee02782e92a354e0ebc7b18fd75b03f38480f514586735158
title: Quote UI Lightning Web Component Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_quote_ui_lwc_catalog_611486.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_quote_ui_lwc_catalog_611486.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf74c5df035b4d36e4e91bdf670e44c27773da0f6d68ade9b1f5ba75ff8648aa
description: The Quote UI is made up of a bunch of Lightning web components (LWCs) to get you started with providing your agents with functionality they can use to create quotes, issue policies, and manage policies.
products:
  - Insurance
release: "264"
---
# Quote UI Lightning Web Component Catalog

The Quote UI is made up of a bunch of Lightning web components (LWCs) to get you started with providing your agents with functionality they can use to create quotes, issue policies, and manage policies.

We've detailed some of the LWCs that comprise the Quote UI.

- **[insQuote Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.insurance_insquote_lwc.htm&release=264.0.0&type=5)**  
    Use this component to display a quote. Calling other Lighting web components, insQuote, called **Vlocity Insurance Quote** in the Lightning App Builder, displays root products, coverages, insured items, insured parties, and attributes.
- **[insQuoteCoverage Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.insurance_insquotecoverage_lwc_611617.htm&release=264.0.0&type=5)**  
    This component shows users a coverage on a quote.
- **[insQuoteCoverageList Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.insurance_insquotecoveragelist_lwc_611701.htm&release=264.0.0&type=5)**  
    This component displays all the coverages for a quote.
- **[insQuoteInsuredItems Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insquoteinsureditems_lwc_611750.htm&release=264.0.0&type=5)**  
    The insQuoteInsuredItems component, called **Vlocity Insurance Quote Insured Items** in the Lightning App Builder, shows users all the insured items in a quote.
- **[insQuoteProductList Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insquoteproductlist_lwc_611812.htm&release=264.0.0&type=5)**  
    This component shows the list of eligible products that can be added to start building the quote.
- **[insQuoteSingleRoot Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insquotesingleroot_lwc_611900.htm&release=264.0.0&type=5)**  
    This component acts as a container for a root product and its child items.
- **[insOsMultiInstanceProducts Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.insurance_insosmultiinstanceproducts_lightning_web_component.htm&release=264.0.0&type=5)**  
    The insOsMultiInstanceProducts Lightning web component is an enhanced version of the insOsMultiGrandchildrenProduct Lightning web component with the enableEdit option to edit insured item attributes. This component displays product information in OmniScripts that offer quote and policy purchase flows for insurance products that are multi-instance and include insured products and insured parties.
- **[insOsMultiInstanceChildProducts Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.insurance_insosmultiinstancechildproducts_lightning_web_component.htm&release=264.0.0&type=5)**  
    The insOsMultiInstanceChildProducts Lightning web component displays two levels of insured items, and coverages for the second level of insured items, in a quote OmniScript.