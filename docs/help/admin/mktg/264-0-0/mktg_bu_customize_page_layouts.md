---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1981dc40bf07bfe8d0160fc54a5478e168b7e63788b3c7096f3b58e1ed7deffe
title: Customize Page Layouts for Business Units
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_bu_customize_page_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_bu_customize_page_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40c7ba8ebfd3b1f2d59654ec1baf721c9777628d471b3f011d4fcdec8f8b09d9
description: To display Data 360 Lightning components, such as Profile Engagement and Profile Insights, in the context of a business unit on a record page, use the Business Unit Container component. This container component contains a business-unit dropdown and is available in the Lightning App Builder for the Contact, Lead, and Prospect records.
products:
  - Marketing
release: "264"
---
# Customize Page Layouts for Business Units

To display Data 360 Lightning components, such as Profile Engagement and Profile Insights, in the context of a business unit on a record page, use the Business Unit Container component. This container component contains a business-unit dropdown and is available in the Lightning App Builder for the Contact, Lead, and Prospect records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

A Salesforce or marketing admin can access the Lightning App Builder from the Object Manager or the Setup menu on the Campaign record page.

The Business Unit Container renders child components based on the selected business unit at run time, updating all data to reflect the associated data space. This single component simplifies the admin setup and ensures that users only see relevant, partitioned marketing data. The component is only visible in orgs with more than one business unit and to members of business units.

## Business Unit Container Settings

Configure sections that appear on a record page based on the user's selected business unit. You can configure these sections by selecting one of these business unit scopes:

- Specific Business Unit: Define settings for each business unit.
- Default Settings: Define settings for a fallback section, which is used for any business unit that doesn’t have its own specific configuration.

To configure fields for Data 360 Profile Engagement and Profile Insights, see [Recommended Page Customization](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_page_layouts_ref.htm&type=5&language=en_US).

To learn more about customizing pages in Marketing Cloud Next, see [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&language=en_US).