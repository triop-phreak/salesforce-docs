---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25769b03b08fc89a043542430b741d6cbfbf44af7ca8b9f139d4780aaa5e2fec
title: Lightning Experience Record Page Views
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/customize_records_record_page_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.customize_records_record_page_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4ba61ffa934f7f66dbcaaa142711e8cae43413911a68f0ff114272548afec21
description: Choose the default view for record pages in Lightning Experience. There are two out-of-the-box options, each with a different focus and organization. Pick the view that supports your users’ business needs and preferences.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Lightning Experience Record Page Views

Choose the default view for record pages in Lightning Experience. There are two out-of-the-box options, each with a different focus and organization. Pick the view that supports your users’ business needs and preferences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and the Salesforce mobile app for iOS and Android</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Full View

Displays record information in a data-dense, single column. This view emphasizes details and related lists by putting all the information on the same page. If you’re transitioning to Lightning Experience, this view is similar to Salesforce Classic.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important To maintain performance quality, Full view isn’t available for all org configurations. To access Full view your page layout must have:

- No more than 50 fields
- No more than 12 related lists
- No inline Visualforce components

![A screenshot of a record page that uses Full view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/record_page_view_full.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note You can’t collapse sections on the record detail page on the Salesforce mobile app.

## Grouped View

Groups record information across tabs and columns. This view helps users focus on what’s needed in the moment, and minimizes scrolling.

![A screenshot of a record page that uses Grouped view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/record_page_view_grouped.png)