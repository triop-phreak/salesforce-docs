---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3a1d075657ba6b288611e6f8506ff8dd370f1cf7d9bbe9284f540497b025be2
title: Lookup Search in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_lookup_cex.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_lookup_cex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cd35d16a40ee39836a291796164395dab76acd5cca3295b3c11b1fa283a08e0
description: Lookup fields allow you to associate two records together in a relationship. For example, a contact record includes an account lookup field that associates the contact with its account.
products:
  - Cross Cloud
release: "264"
---
# Lookup Search in Salesforce Classic

Lookup fields allow you to associate two records together in a relationship. For example, a contact record includes an account lookup field that associates the contact with its account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Database.com</strong></td></tr></tbody></table>

Salesforce Classic has two types of lookup searches.

- Standard—Searches a limited set of fields for each object, such as the name field. Results are limited to 50 records at a time. You can’t sort, filter, or customize the columns in the results.
- Enhanced—Searches more fields for each object. Search queries are broken into separate search terms for better results. Enhanced lookups return up to 2,000 of the most relevant records, and you can refine results via sorting and filtering. Requires admin setup.

- **[Lookup Search Glossary](https://help.salesforce.com/s/articleView?id=ai.search_classic_lookups_glossary.htm&release=264.0.0&type=5)**  
    Use this cheat sheet to view what Lookup features are available in Salesforce Classic.
- **[Standard and Enhanced Lookups in Salesforce Classic](https://help.salesforce.com/s/articleView?id=ai.search_lookupdialog.htm&release=264.0.0&type=5)**  
    Salesforce objects often include lookup fields that allow you to associate two records together in a relationship. For example, a contact record includes an Account lookup field that associates the contact with its account. Lookup fields appear with the search icon on record edit pages. Clicking the icon opens a lookup search dialog that allows you to search for the record that you want to associate with the record you’re editing. There are two main types of lookups: standard and enhanced.
- **[Configure Lookup Search Results in Salesforce Classic](https://help.salesforce.com/s/articleView?id=ai.search_enhanced_lookup_configure.htm&release=264.0.0&type=5)**  
    After you’ve defined lookup fields, configure your search settings. Enable enhanced lookups and lookup auto-completion, and start customizing your lookup filter fields.
- **[Lookup Search Auto-Completion](https://help.salesforce.com/s/articleView?id=ai.search_lookup_autocompletion.htm&release=264.0.0&type=5)**  
    If enabled by your administrator, lookups support auto-complete.

#### See Also

- [Configure Lookup Search Results in Salesforce Classic](https://help.salesforce.com/s/articleView?id=ai.search_enhanced_lookup_configure.htm&release=264.0.0&type=5 "After you’ve defined lookup fields, configure your search settings. Enable enhanced lookups and lookup auto-completion, and start customizing your lookup filter fields.")