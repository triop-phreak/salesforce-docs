---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d286e46d6c267e110cd38afc5410dd429d56bb52fe600774e81ed8b96e184849
title: Considerations for Working with Marketing App Extensions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_extensions_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_extensions_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2941542a513cf164fefd7584f4a7b71db75e923aa29df1e3c90321c9bf322a6a
description: Keep these considerations in mind when working with marketing app extensions and their related objects.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Considerations for Working with Marketing App Extensions

Keep these considerations in mind when working with marketing app extensions and their related objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Plus</strong>, <strong>Advanced</strong>, and <strong>Premium</strong> Editions</span></td></tr></tbody></table>

- The first Salesforce admin or designated marketing admin to access marketing app extensions must have the Manage Public List Views user permission. Subsequent users don’t need the permission to work with the feature.
- A developer is required to complete the integration for external activities and recommended to customize external actions. See the [developer guide for this feature](https://developer.salesforce.com/docs/marketing/pardot/guide/extensibility-features-overview.html) for more information.
- Each marketing app extension requires at least one business unit assignment. You can add multiple business unit assignments to a single extension.
- You can control which extensions, activities, and actions are available to use in automations by marking them as active.
- Data from active external activities is available to use in automation rules, segmentation rules, and Engagement Studio programs. Active external actions are available only in Engagement Studio programs.
- The number of active extensions, activities, and actions that you can have at one time depends on your edition.
    - Plus—10 active extensions, with 10 active activities and 10 active actions per active extension
    - Advanced—20 active extensions, with 20 active activities and 20 active actions per active extension
    - Premium—30 active extensions, with 30 active activities and 30 active actions per active extension

#### See Also

- [_Account Engagement API_: Work with Extensibility Features](https://developer.salesforce.com/docs/marketing/pardot/guide/extensibility-features-overview.html)
- [_Trailhead_: Extensibility Features for Account Engagement](https://trailhead.salesforce.com/content/learn/modules/pardot-external-activities-quick-look)