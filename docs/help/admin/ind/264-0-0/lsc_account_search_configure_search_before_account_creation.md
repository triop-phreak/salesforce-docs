---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25e25857692164596cfce86bd6774c9512be334a4d2cc6901f9bfc9918b286d6
title: Configure Advanced Search (Search-Before-Create) for Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_search_configure_search_before_account_creation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_configure_search_before_account_creation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf7b3a4372b6df6f8ee595d72e98d1dca09ccbbe4ab5a08c9f89b053ed661d18
description: Enable advanced search (a search-before-create step) for accounts, and configure the search criteria and results shown on the Advanced Search page.
products:
  - Life Sciences
release: "264"
---
# Configure Advanced Search (Search-Before-Create) for Accounts

Enable advanced search (a search-before-create step) for accounts, and configure the search criteria and results shown on the Advanced Search page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

If the search-before-create step is enabled for accounts, the Accounts tab shows a button labeled **Advanced Search** instead of **New**. When a user clicks **Advanced Search**, they get an option to first search for matching records before creating an account record. This search confirms that the account doesn't already exist and prevents the creation of duplicate account records. On the Advanced Search page, a user can search for an account by attributes other than the account name, to further refine their search. After the user confirms that the account doesn't exist, they can proceed with creating it.

Here is the workflow for configuring advanced search for accounts:

- Enable advanced search (search-before-create) for accounts.
- Configure the search fields on the Advanced Search page and the fields shown in the search results.

- **[Enable Advanced Search for Accounts](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_enable_search_before_create_for_account.htm&release=264.0.0&type=5)**  
    Enable users to search for matching accounts before creating a new record on the standard Accounts tab. This prevents the creation of duplicate account records.
- **[Configure Advanced Search and Search Result Pages](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_configure_advanced_search.htm&release=264.0.0&type=5)**  
    Configure the field sets and settings that control the Advanced Search page, where users search for existing accounts before creating an account. Field set mappings define the fields used for search criteria by record type. General settings control related options, including external search results, contact point address sorting, and the field sets used for business license search and for affiliation and specialty details. You can apply these configurations at the org and profile level.