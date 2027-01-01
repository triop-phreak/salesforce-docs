---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9c0776c9cc2f5446430b96540ad9371f9d96d47b22784fb2f6cfef11e33a0f7
title: Page Layout Tips
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/layouts_tips.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.layouts_tips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7c053a2b99a293fb86e30f49c70e33037c11a107629c53b481cb7f7db2fa6e1
description: Here are a few tips to keep your page layouts organized and easy to use.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Page Layout Tips

Here are a few tips to keep your page layouts organized and easy to use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Page layouts available in: all editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Creation and deletion of page layouts available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- Use field-level security to restrict users’ access to fields; then use page layouts to organize detail and edit pages within tabs. This reduces the number of page layouts for you to maintain. Field-level security settings override the visible and read-only settings on the page layout if the field-level security has a more restrictive setting than the page layout.
- Remove unnecessary fields.
- Keep the number of required fields to a minimum.
- Group similar fields with sections.
- Think about the right TAB key order for each section.
- Check your layouts in Read and Edit modes.
- Add help and description text to custom fields. Use it to explain to users what data you’re looking for in the field.
- In Professional, Enterprise, Performance, Unlimited, and Developer Editions, use record types to provide unique layouts for different records.
- Optimize related lists—adjust their overall order, the sorting of the records, and display of relevant columns and buttons.
- If you want to customize the user profile layout in the Salesforce mobile app, create a new layout or edit an existing layout in the User Profile Page Layouts section.
- If a dependent lookup is above its controlling field on a page layout, make its lookup filter optional or redesign the page layout. Placing a required dependent lookup above its controlling field on a page layout could confuse users who typically start from the top of the page when entering data.
- A background process periodically runs that cleans up metadata associated with deleted custom fields. This process will affect the Last Modified Date and Last Modified By fields on page layouts, record types, and custom objects.
- Salesforce recommends creating no more than 200 page layouts. Although there is no limit, it can be difficult to manage your page layouts if you have more than 200.