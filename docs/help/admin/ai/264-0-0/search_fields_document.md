---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8400685557f9dcf358c32ea0e328f67ca750c98065c1f52a5380c92c864902aa
title: "Searchable Fields: Document"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_fields_document.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_fields_document.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a66698b9e28e672c35ff9f6baaeb22e78890d3720a117a8052943c4afadb0c5
description: Searchable fields for Document Salesforce Classic include various standard and custom fields that are relevant to the document. These fields can depend on an organization's configuration and customization.
products:
  - Cross Cloud
release: "264"
---
# Searchable Fields: Document

Searchable fields for Document Salesforce Classic include various standard and custom fields that are relevant to the document. These fields can depend on an organization's configuration and customization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Database.com</strong></td></tr></tbody></table>

To find a document, use global search or the **Find Document** button on the Documents tab. Sidebar search and advanced search aren’t designed to find documents.

     
| Searchable Fields | Sidebar Search | Advanced Search | Standard Lookup Search | Global Search | Documents Tab |
| --- | --- | --- | --- | --- | --- |
| Document Name |   |   | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) |
| Body |   |   |   | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) |
| Keywords |   |   | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) |
| All standard text fields |   |   |   | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) |
| All custom auto-number fields and custom fields that are set as an external ID(You don't need to enter leading zeros.) |   |   |   | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) |
| All custom fields of type text, text area, long text area, rich text area, email, and phone |   |   |   | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) | ![Check](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png) |

#### See Also

- [Searchable Fields by Object in Salesforce Classic](https://help.salesforce.com/s/articleView?id=ai.search_fields_cex.htm&release=264.0.0&type=5 "Your search results for a particular object depend on two factors: the type of search and the searchable fields for that object. Salesforce Classic has several search types—sidebar, advanced, global, and lookup.— Each type searches a unique set of fields for each object. Learn which search types and searchable fields are available for a given object.")