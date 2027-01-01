---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86e530080562eed64778907e66af835ff36d1eaeda238e756f84d3b952db238a
title: Relevance Based Account Search on the iPad
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_search_relevance_based.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_relevance_based.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 104f50a84361262a358b65447657c8571bbfa0d81dccefd67e95849d6a91842b
description: Help users run an enhanced Account Search to find accurate, precise, and relevant results. Configure field sets with which you want users to run the search on the mobile. You can configure and add custom fields, such as custom IDs to the field sets for account, healthcare provider, provider account territory info, and contact point addresses. Then, configure the field sets in the Account Management admin console settings. Users find the matching fields using dynamic filters that identify the category the field belongs to.
products:
  - Life Sciences
release: "264"
---
# Relevance Based Account Search on the iPad

Help users run an enhanced Account Search to find accurate, precise, and relevant results. Configure field sets with which you want users to run the search on the mobile. You can configure and add custom fields, such as custom IDs to the field sets for account, healthcare provider, provider account territory info, and contact point addresses. Then, configure the field sets in the Account Management admin console settings. Users find the matching fields using dynamic filters that identify the category the field belongs to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Note that relevance-based search is available only on iPad in offline, standard account search. It’s not available online, Advanced Search, Search Before Create, or other account searches in the mobile app.

On the iPad, the enhanced Account Search uses an advanced searching logic to find results with precision. Instead of clubbing matches of all types by alphabetical order, the enhanced search uses Best Match 25 to rank results by match strength, with the most relevant match first. Dynamic quick filters help users identify the category of a matching result. Users can switch between three search modes. Each mode searches only the fields included in the configured field sets for its objects.

- Account-only: Searches configured fields on the Account, Healthcare Provider, and Provider Account Territory Info objects.
- Address-only: Searches configured fields on the Contact Point Address object.
- Consolidated: Combines the results from account-only and address-only searches but doesn’t match keywords across fields or objects.

By switching between an account-only view, an address-only view, and a consolidated view, users can locate the field that matched the search criteria.

By default, the enhanced Account Search provides a relevance-based ranking, but users can sort the results manually. In manual sort, results are in alphabetical order of the sort type. For example, if the sort type is State, the results appear in alphabetical order of the state name. The results revert to the relevance-based sorting when a new search is run.

The enhanced Account Search requires at least three characters in the search bar to run. For a record to appear in the results, all entered keywords must match within a single field. Matching keywords across multiple fields in an object’s field set isn’t supported. Matching keywords across multiple objects is supported, but all the keywords must match only one field on an object in all the three search modes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The relevance-based search runs on pre-built indexes in the background. For new users, the indexes are built when they first access this feature. For existing customers, the indexes are built during the first background sync, as a one-time process. After that first backfill, the indexes are kept up to date automatically.

To help users run the enhanced Account Search, [configure field sets](https://help.salesforce.com/s/articleView?id=platform.fields_editing_field_sets.htm&type=5&language=en_US) for accounts, addresses, provider activity territory info, and healthcare providers. You can also add custom fields to the field set.

- **[Configure Standard Search Field Sets in the Admin Console](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_configure_field_sets_admin_console.htm&release=264.0.0&type=5)**  
    Define the fields against which sales reps run the standard search and the relevance-based search on the iPad.