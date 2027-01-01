---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37f11054341f1b9af27bf519b9a2de8da6d01e6dfc93e6e004901be9a7f0183d
title: Considerations for Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_manager_considerations_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_manager_considerations_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d974ea1686b959f757f3c37bd5c9eacc9b980c7b6d7af4f72851795123ac20b9
description: Keep a few considerations in mind when defining rules in a Search Manager configuration.
products:
  - Cross Cloud
release: "264"
---
# Considerations for Rules

Keep a few considerations in mind when defining rules in a Search Manager configuration. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Einstein Search in Lightning Experience</td></tr></tbody></table>

- You can define up to 10 rules per object in a search configuration.
- You can define rules on filterable fields of type Lookup, Picklist, RecordType, and Checkbox.
- A record must meet all the rules defined to appear in the search results.
- Rules apply to Search Answers, instant results, recommended results, and keyword search.
- If you define a rule on a lookup field in the source Salesforce org, and the Value field matches no records or multiple records in the destination org, the migration fails. For example, if you set the Value field to Example in the source org, and there are no records named Example or if multiple records are named Example in the destination org, the migration fails. Usernames are unique between orgs, so you can’t migrate rules defined with usernames.
- Rules defined for a field only apply to users who have read access to the field.

#### See Also

- [Filter Search with Rules](https://help.salesforce.com/s/articleView?id=ai.search_manager_filter_rules.htm&release=264.0.0&type=5 "Filter out irrelevant results before your users see them by adding rules to a search configuration. Rules are hidden filters that define the scope of the search results to show. ")