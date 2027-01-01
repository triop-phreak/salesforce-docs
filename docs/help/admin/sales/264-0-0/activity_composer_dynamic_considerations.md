---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e026c4d7b50d2cb36c83a7d47184fd0bf2d5d9240c5cd3fd210311471b108b8
title: Considerations for Using the Dynamic Activity Composer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/activity_composer_dynamic_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.activity_composer_dynamic_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7417ab0a0f60954646a9d69f32182c83ca42e5ec359031d1321fba4c2ce807a9
description: Review considerations for using the dynamic activity composer instead of the tabbed activity composer.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Using the Dynamic Activity Composer

Review considerations for using the dynamic activity composer instead of the tabbed activity composer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in all editions except <strong>Starter</strong></td></tr></tbody></table>

The dynamic activity composer is different from the tabbed activity composer.

- Macros don’t work with the dynamic activity composer. To use macros, revert to the tabbed activity composer.
- If feed tracking is enabled, the dynamic activity composer doesn’t work in the Case object.
- The Add Call to To Do List and Add Email to To Do List options appear only if the To Do List is in the utility bar and at least one task action is in the dynamic activity composer.
- To launch a quick action from your custom component using the dynamic activity composer, use the `lightning-navigation` and `lightning-page-reference-utils` components.

#### See Also

- [Switch Between the Tabbed and Dynamic Activity Composer](https://help.salesforce.com/s/articleView?id=sales.activity_composer_return_to_tabbed.htm&release=264.0.0&type=5 "An admin determines whether users see the tabbed activity composer or the dynamic activity composer on a page.")
- [Lightning Aura Components Developer Guide: Create an Email as a Quick Action with Aura Components](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_using_email_quick_actions.htm)
- [Lightning Web Components Developer Guide: Create an Email as a Quick Action with Lightning Components](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/use_quick_actions_email)