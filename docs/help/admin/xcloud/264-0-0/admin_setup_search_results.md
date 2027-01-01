---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80a360be1c872c7041a1efd2e4553189bbccc8fab2f9e3422dbd4883c782caa0
title: Setup Search Results Page (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_setup_search_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_setup_search_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84e8ec0d2b3f2703037331d53b664298e154e3ccd3da39b20492fcb1174db93e
description: The Setup Search Results page displays various types of items in Setup that match your search terms, including approval items, custom objects and fields, custom profiles, permission sets, workflow items, users, and so on.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Setup Search Results Page (Beta)

The Setup Search Results page displays various types of items in Setup that match your search terms, including approval items, custom objects and fields, custom profiles, permission sets, workflow items, users, and so on.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Advanced Setup Search is in beta. It is production quality but has known limitations.

In the Setup Search Results page he left pane shows each category with the number of results in parentheses.

- Click any category to see only that category’s results.
- If you’ve filtered your results by category, click **All Results** to show all search results.
- Click a result name to open it or click **Edit**.
- Use the search box at the top of the page to search Setup again.

Search terms that match a user’s name or Experience Cloud site nickname (the Nickname field in the user detail page) return results that show the user’s name only. If the nickname doesn’t match the username, the result might not be obvious. For example, if a user who’s named Margaret Smith has the nickname Peggy, a search for peg returns Margaret Smith.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)

Tip When viewing setup search results, bookmark the results page in your Web browser to easily perform the same search in the future. For example, if you often search for “smit”, you can bookmark the results page to perform the same search again. The URL for this bookmark would be something like https://MyCompany.salesforce.com/ui/setup/SetupSearchResultsPage?setupSearch=smit.

#### See Also

- [Find Items in Setup with Advanced Setup Search (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.admin_setup_search.htm&release=264.0.0&type=5 "With Advanced Setup Search, users can search for many types of items in Setup. These items including approval items, custom objects and fields, custom profiles, permission sets, workflow items, users, and so on.")