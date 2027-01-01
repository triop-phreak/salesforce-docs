---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1b91ba7030279d7cbbb098f500c59a550a776905edf9cfeeb009f6ccf794bcc
title: Account Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_search_set_account_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_set_account_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c1fdee6bc830eeef0ed0e2e75783b6a947309bc82ee903984e5c2e9bc042eb7
description: Customize how users find and manage accounts by configuring various settings in the Admin Console. You can define search criteria and results and adjust the appearance and behavior of search options. You can manage this setup at both the org and profile levels, and further refine it by record type.
products:
  - Life Sciences
release: "264"
---
# Account Search

Customize how users find and manage accounts by configuring various settings in the Admin Console. You can define search criteria and results and adjust the appearance and behavior of search options. You can manage this setup at both the org and profile levels, and further refine it by record type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Locate and manage accounts efficiently with Account Search. Focus on strategic, high-value tasks by using an extensive search functionality with customizable search options and result layouts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Because you can manage this setup at both the org and profile levels, these settings use the Admin Console hierarchical framework. Before you configure them, review how precedence works and the related considerations in [Hierarchical Settings in the Admin Console](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_console_hierarchical_settings.htm&release=264.0.0&type=5 "Several Life Sciences Cloud Admin Console configurations use a hierarchical framework, so you can define settings at the org default level or override them for specific user profiles. Review how precedence works and the current considerations before you plan your configuration.").

Account Search makes it easier for users to find accounts efficiently in the Salesforce org. Users can find accounts across the entire Salesforce ecosystem or even search external systems such as a master data management (MDM) system or IQVIA’s OneKey database. Users can focus on the right accounts by downloading and aligning accounts to a specific territory.

Users begin their workflow with an internal Salesforce search by using keywords. The search checks for accounts not in their territory. If users don’t find the account they're looking for, they have the option to search externally to identify potential accounts. Users can also use advanced search to further refine their search by using attributes. If the required account doesn't exist, the user confirms its absence before initiating the account creation process. This ‌flow prevents duplicates, thus maintaining data integrity and reducing redundancy.

Here’s a video of the process to help you get started.

If you aren’t able to watch the video in full screen mode, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/play_btn.png)Configure Account Search and Search Before Create Settings](https://salesforce.vidyard.com/watch/XpKpdKa6gZph4ss99rxGjK).

- **[Define Sharing Settings for Account Search](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_define_sharing_settings.htm&release=264.0.0&type=5)**  
    Ensure the automatic update of searchable HCP data in the batch job runs successfully by configuring the Care Specialty object’s sharing settings.
- **[Configure User-Specific Country Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_set_user_available_preferred_countries.htm&release=264.0.0&type=5)**  
    Narrow the account search scope by configuring the user-specific country settings. Define countries accessible by a user, and designate a country preferred by the user for specific interactions.
- **[Relevance Based Account Search on the iPad](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_relevance_based.htm&release=264.0.0&type=5)**  
    Help users run an enhanced Account Search to find accurate, precise, and relevant results. Configure field sets with which you want users to run the search on the mobile. You can configure and add custom fields, such as custom IDs to the field sets for account, healthcare provider, provider account territory info, and contact point addresses. Then, configure the field sets in the Account Management admin console settings. Users find the matching fields using dynamic filters that identify the category the field belongs to.
- **[Customize Account Search Preferences](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_customize_account_search_preferences.htm&release=264.0.0&type=5)**  
    Customize the appearance and behavior of account search options available to users by configuring settings in the Admin Console. You can do this at the org and profile level.
- **[Configure External Search](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_configure_external_search.htm&release=264.0.0&type=5)**  
    Customize the behavior of external search functionality for users‌. You can configure these settings at the org and user levels.
- **[Configure Advanced Search (Search-Before-Create) for Accounts](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_configure_search_before_account_creation.htm&release=264.0.0&type=5)**  
    Enable advanced search (a search-before-create step) for accounts, and configure the search criteria and results shown on the Advanced Search page.
- **[Set up External Search by Using Built-In MuleSoft Integration](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_external_search_mulesoft_integration.htm&release=264.0.0&type=5)**  
    Integrate Life Sciences Cloud with configured external data sources, such as an MDM or IQVIA’s OneKey, to extend account searches beyond Salesforce. This integration helps sales reps find and add accounts that aren't yet available in Salesforce.

#### See Also

- [Search for Accounts and Align Accounts with Your Territory](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_outside_territory.htm&release=264.0.0&type=5 "Locate accounts in Salesforce outside your territory using account-related keywords. Expand the search outside Salesforce to include accounts from external sources such as an MDM or IQVIA OneKey database.")
- [Refine Account Search Results by Using Advanced Search Criteria](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_advanced_search.htm&release=264.0.0&type=5 "Enhance your search experience with advanced criteria such as account type and licenses when Search Outside Territory is insufficient for finding specific accounts. Perform targeted, attribute-based searches to locate accounts in Salesforce and in external systems.")