---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 614b16fdf5e710d9a28a7af818a8af583b602c8935107726a1b444bf65d70a6a
title: B2B Commerce Cookies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_cookies.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_cookies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d858e0f8c0e9eb282fb47d4903ca424881c3fd4a96929399b6a4992191c26e4
description: B2B Commerce stores use cookies to improve functionality and accelerate processing times. By saving a user’s settings, cookies can enhance the user’s experience and the performance of the store. In addition to these Commerce-specific cookies, stores can use cookies that apply to all Experience Cloud sites.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# B2B Commerce Cookies

B2B Commerce stores use cookies to improve functionality and accelerate processing times. By saving a user’s settings, cookies can enhance the user’s experience and the performance of the store. In addition to these Commerce-specific cookies, stores can use cookies that apply to all Experience Cloud sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Salesforce doesn’t currently provide functionality for end-user cookie consent management. The platform is compatible with many existing third-party solutions. We recommend that you work with your internal IT teams or consult your implementation partners to identify the right solution for your organization’s needs.

Cookies are divided into required, functional, and marketing. Functional cookies include preferences and statistics.

- **Required**: Strictly necessary to browse the website and to use its features.
- **Functional: Preferences**: Used by the website to remember choices made previously. Language settings are an example of a preference type cookie.
- **Functional: Statistics**: Used to collect information about how a website is used, including links clicked and which pages users visited.
- **Marketing**: Used to track online activity for a more personalized experience, including relevant advertisement.

This table describes the Commerce cookies collected by Salesforce. For additional cookies, see [Experience Cloud Cookies](https://help.salesforce.com/s/articleView?id=experience.networks_cookies.htm&language=en_US).

   
| Cookie Name | Duration | Cookie Type | Description |
| --- | --- | --- | --- |
| `cqcid` | 1 year | Functional: Statistics | Provides a unique value for an unregistered buyer or shopper. Used by Commerce Einstein to track activity. For more information, see [Tracked Data](https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_data.htm&language=en_US). |
| `GuestCartSessionId_{storeId}` | 7 days or custom guest cart expiration time | Required | Provides a unique ID for a guest user's cart session. For more information, see [Enable Guest Access to a Store](https://help.salesforce.com/s/articleView?id=commerce.comm_config_guest_browsing.htm&language=en_US). |
| `guest_uuid_essential_{siteId}` | 1 year | Required | Provides a unique ID for guest users in Experience Cloud sites. Expires one year after the user’s last visit to the site. |

#### See Also

- [Experience Cloud Cookies](https://help.salesforce.com/articleView?id=experience.networks_cookies.htm&type=5&language=en_US)
- [Storefront Activity Tracking](https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_activity_tracking_top.htm&release=264.0.0&type=5 "Storefront activity tracking captures browser-based, real-time customer activities on your storefront, unless settings are explicitly changed by the customer.")
- [Enable Semantic Search for Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_enable_semantic_search.htm&release=264.0.0&type=5 "Semantic search improves your search results by matching and returning items that are semantically related to a query. Semantic search requires a Content Security Policy (CSP) trusted site for the Commerce Einstein domain.")