---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5395817cc94e432b994d0936f31920460e9d348a7640ad6af8888db1917b931c
title: Lookup Search Auto-Completion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_lookup_autocompletion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_lookup_autocompletion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fa0a8f98e82b7ca8ff3892a679cc546477944ecf59d324dcb6de7d6c8d29ad1
description: If enabled by your administrator, lookups support auto-complete.
products:
  - Cross Cloud
release: "264"
---
# Lookup Search Auto-Completion

If enabled by your administrator, lookups support auto-complete.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All </strong>Editions <strong>except Database.com</strong></td></tr></tbody></table>

Both standard lookups and enhanced lookups can display a dynamic list of matching recently used records when a lookup field is edited. This list is restricted to objects of the appropriate type and, except for lookups of users, is populated from recently used items. For example, while editing an Account lookup, you can see recently used accounts with names that match the prefix you have entered. Recently used contacts don't appear in this list.

If an admin selects **Use Recently Viewed User Records for Blank and Auto-Complete Lookups** on the Search Settings page, the user’s 200 most-recent records are returned and sorted in alphabetical order by first and last name. If this setting is not selected, the 200 most-recent records from across the org are returned and sorted in alphabetical order by first and last name. It also stops populating records when the 200 record limit is reached, due to search crowding.

Lookup auto-completion is subject to the following restrictions.

- You must have recently visited records of the appropriate type to populate the lookup’s auto-completion list.
- You must be editing the lookup field on a record's edit page.

Hover details are displayed only for lookup fields on object types that are included in lists of recently used records. For example, products aren’t included in lists of recently used records, so hover details aren’t displayed for a product lookup field.

#### See Also

- [Enable Lookup Auto-Completion](https://help.salesforce.com/s/articleView?id=ai.search_enhanced_lookup_enable_autocomplete.htm&release=264.0.0&type=5 "Enable lookup auto-completion so users can select items from a dynamic list of matching, recently used records when editing a lookup field. It’s supported for account, contact, user, opportunity, and custom object lookups.")