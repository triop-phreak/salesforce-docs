---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa96b11a7286685d88b7123665cc4a0f8ee54eed5a5a2ea8531717140fe58232
title: Notes on Using Lookup Filters with Person Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/fields_lookup_filters_notes_person_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.fields_lookup_filters_notes_person_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f1bfc2faa252352042241ff63a7fcbec511a055edfe3fe61986c10cf9c8f28c
description: If your organization uses person accounts, keep these considerations in mind.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Notes on Using Lookup Filters with Person Accounts

If your organization uses person accounts, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except for <strong>Database.com</strong>.</td></tr></tbody></table>

- Person Accounts don't support Contact filters; however, Person Accounts support Account filters. For example, if the Account field has a dependent lookup filter that's added to a Person Account, dependent lookups are supported. If the Contact field has a dependent lookup filter that's added to a Person Account, dependent lookups aren't supported.
- Lookup filter criteria on Account Name only apply to business accounts, not person accounts. For example, your lookup filter criteria is `Account Name does not contain book`. Business accounts with “book” in the name, such as John’s Bookstore, aren’t valid. Person accounts with “book” in the name, such as John Booker, are valid. The person accounts show in the lookup dialog for the Account field. If you must filter on the name for a person account, use the First Name or Last Name fields instead.
- To restrict the values of a lookup field to one type of account (person or business), use the Is Person Account field in your lookup filter criteria. For example, to restrict a lookup to only person accounts, include the following in your lookup filter criteria: Is Person Account equals True.
- You can't package lookup filters that reference standard fields specific to person accounts, such as the Email and Title fields.

#### See Also

- [Lookup Filters](https://help.salesforce.com/s/articleView?id=platform.fields_lookup_filters.htm&release=264.0.0&type=5 "Improve user productivity and data quality with lookup filters. Lookup filters are administrator settings that restrict the valid values and lookup dialog results for lookup, master-detail, and hierarchical relationship fields.")