---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba1f42c6b619290491ed2aa5bc813f127a231e62b0fd96098752c57310637458
title: About Lists and Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_lists_filters_how_they_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_lists_filters_how_they_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c300c66b7ea59411e3d1119638aa61f8f8f43c6641da8929ebec4e736f7003d
description: With this feature, users can identify, refine, and engage with target accounts in the Life Sciences Cloud for Customer Engagement app. Users can segment accounts by specific criteria, focus on relevant results, and act directly from the list.
products:
  - Life Sciences
release: "264"
---
# About Lists and Filters

With this feature, users can identify, refine, and engage with target accounts in the Life Sciences Cloud for Customer Engagement app. Users can segment accounts by specific criteria, focus on relevant results, and act directly from the list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud and the Life Sciences Cloud for Customer Engagement Add-On license</td></tr></tbody></table>

Lists and filters created and managed are available across both the **Accounts** and **Calendar** tabs.

For differences between mobile and desktop functionality, see [Compare the Life Sciences Cloud Mobile App and Desktop Site](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_mobile_desktop_comparison.htm&type=5&language=en_US).

## Identify and Target Accounts

Organize accounts into lists, or dynamically filter them by specific criteria.

- Lists: Static groups of accounts. Accounts remain in a list until users manually add or remove them. Use lists to manage curated sets of accounts, such as campaign targets or routine planning groups.
    
    For example, a rep manually adds accounts to a list to invite them to an upcoming congress event.
- Filters: Generate account results based on defined criteria. When account data changes, the results update automatically. Use filters to identify accounts that match specific conditions. See [Configure Filters](https://help.salesforce.com/s/articleView?id=ind.lsc_lists_filters_configure_filters.htm&release=264.0.0&type=5 "Define the filter options, manage how users create and share filters, and set up predefined filters for identifying target accounts.").
    
    For example, a rep creates a filter to show all Tier A cardiologists in New York.
    
    Clone a filter to reuse and modify existing criteria without starting from scratch.
- Advanced Filters: Filter accounts by criteria from related objects that aren't available in standard filters. Advanced filters use standard reports for complex filtering across multiple data sources.
    
    For example, create an advanced filter based on a sales performance report to show healthcare providers with decreased prescription volume last quarter.
- Predefined Filters: Identify accounts by using system-generated insights or engagement planning frameworks. Available predefined filters include **Next Best Customer**, **Activity Plan**, and **Activity Plan with Weightages**. See [Configure Predefined Filters](https://help.salesforce.com/s/articleView?id=ind.lsc_lists_filters_predefined_filters.htm&release=264.0.0&type=5 "Let users view the Next Best Customer predefined filter so they can quickly identify recommended accounts, and specify the default snooze duration.").

## Refine and Prioritize Results

After identifying accounts, narrow your results to prioritize targets for engagement planning.

Users can refine and prioritize results by using these features.

- Account type filters: Quickly view specific account types, such as healthcare providers (HCPs) or healthcare organizations (HCOs).
- Record type filters: Focus on accounts that belong to specific account record types.
- Best Time filters: Identify accounts by preferred engagement times for effective visit planning. See [Configure Best Time Filters](https://help.salesforce.com/s/articleView?id=ind.lsc_lists_filters_best_time_filters.htm&release=264.0.0&type=5 "To plan and schedule visits more effectively, let users filter an account by a healthcare professional's preferred engagement time.").
- Sorting: Organize results by fields such as account name, last visit date, or other attributes.
- Preferred Lists and Filters: Pin a list or filter as your default view on the **Accounts** or **Calendar** tab for quick access to frequent segments.

Users can also switch to the map view to visualize accounts geographically. The map view shows accounts based on their address location, helping users quickly identify nearby accounts and plan visits more efficiently.

These capabilities help users quickly focus on the accounts that require attention and prioritize their engagement activities more effectively. See [Configure Account List Display Preferences](https://help.salesforce.com/s/articleView?id=ind.lsc_lists_filters_account_search_preferences.htm&release=264.0.0&type=5 "Control how accounts appear in the Life Sciences Cloud for Customer Engagement lists and filters.").

## Take Action on Target Accounts

Manage multiple accounts directly from list or filter results to support engagement planning without leaving your current view:

- Bulk update fields or ratings
- Schedule group visits
- Send group emails
- Export lists to CSV files
- Share filters with each other

See [Manage Account Lists and Filters Actions](https://help.salesforce.com/s/articleView?id=ind.lsc_lists_filters_enable_actions_lists.htm&release=264.0.0&type=5 "Choose whether to let users select multiple accounts in the mobile app, export lists and filters, and run bulk actions.").