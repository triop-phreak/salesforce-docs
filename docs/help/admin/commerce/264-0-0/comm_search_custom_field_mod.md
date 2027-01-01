---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 670d38eaffeb3f5c64865a17751c7e368f6ce581923962cf21f45c94c85b9830
title: Modify or Remove Searchable Custom Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_search_custom_field_mod.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_search_custom_field_mod.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d99572db5ef8e395ef3b38acac8b6aaf8fa54bb2b085a8b057aa7dd068e849c
description: Before renaming or deleting a custom field that is configured as searchable in your B2B store, mark it as not searchable, and remove it from Results Filters, Sort Rules, and Displayable Fields.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Modify or Remove Searchable Custom Fields

Before renaming or deleting a custom field that is configured as searchable in your B2B store, mark it as not searchable, and remove it from Results Filters, Sort Rules, and Displayable Fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Mark the custom field as [not searchable](https://help.salesforce.com/s/articleView?id=commerce.comm_search_mark_fields.htm&language=en_US) in Searchable Fields.
2. Remove the custom field from [Results Filters](https://help.salesforce.com/s/articleView?id=commerce.comm_search_add_filters.htm&language=en_US).
3. Delete the custom field from [Sort Rules](https://help.salesforce.com/s/articleView?id=commerce.comm_search_sort_rule_edit_delete.htm&language=en_US).
4. Remove the custom field from [Displayable Fields](https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_displayable_fields.htm&language=en_US).
5. [Delete](https://help.salesforce.com/s/articleView?id=platform.deleting_fields.htm&language=en_US) or [modify](https://help.salesforce.com/s/articleView?id=platform.editing_fields.htm&language=en_US) the custom field.
6. Perform a full update of the [search index](https://help.salesforce.com/s/articleView?id=commerce.comm_search_index_build.htm&release=264.0.0&type=5 "Update your search index so that changes to your products appear on your search and category pages. You can manually update the index or turn on automatic system updates.").

#### See Also

- [How Behaviors Are Controlled](https://help.salesforce.com/s/articleView?id=commerce.comm_search_behavior_how.htm&release=264.0.0&type=5 "Each product in your B2B Commerce store is a record of the Product2 object. Use the Product2 object fields to control the behavior of sort, search, facet, and display. All Product2 standard fields are available to all products in your store. If you add custom fields to the Product2 object, those fields are also available to all store products.")
- [Mark Product Fields as Searchable or Not Searchable for a B2B Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_search_mark_fields.htm&release=264.0.0&type=5 "Marking fields as searchable helps the search engine index more content, improving search accuracy and relevance in you B2B Commerce store. Avoid marking fields as searchable if the fields contain sensitive information or provide generic data.")
- [Create Custom Fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&language=en_US)