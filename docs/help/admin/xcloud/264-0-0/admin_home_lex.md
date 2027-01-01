---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fa530d013b9db92c606cad7f87549c00e7f2a1eb28f22d004c461efcb562537
title: Lightning Experience Home Permissions and Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_home_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_home_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e225e933d1c638fee0644eaaedcc555cf7b941ecaa5ff7f6c2ede571a9e0cd1
description: Give your users access to opportunity details and other permissions so they can get the most out of the Home page.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Lightning Experience Home Permissions and Settings

Give your users access to opportunity details and other permissions so they can get the most out of the Home page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

For information about adding news to the Home page, see “Account Settings” in the Salesforce Help.

Today’s Events shows the next five meetings scheduled today. Today’s Tasks shows the next five tasks due today.

The performance chart and Key Deals display opportunity information about a rep’s sales team if they have an associated team. Otherwise, the chart displays opportunities owned by the rep. The performance chart isn’t compatible with custom fiscal years. If you have custom fiscal years enabled in your org, create your own reports and dashboards to display on the Home page.

To populate the performance chart, Key Deals, and the Assistant, users must have these permissions.

Required Permissions for Home Features    
| Permission or Setting | Performance Chart | Key Deals | Assistant |
| --- | --- | --- | --- |
| Read access to the Opportunity object and sharing access to relevant opportunities | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png) | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png) | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png) |
| Read access to the Opportunity object’s Amount field | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png) | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png) |   |
| Read access to the Opportunity object’s Probability field | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png) |   |   |
| “Run Reports” user permission enabled for users | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png) |   |   |
| Closed opportunities or open opportunities with a probability over 70% during the current fiscal quarter | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png) |   |   |
| Read access to the Lead object |   |   | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png) |

For information about configuring action buttons in the Assistant, see “View Important Updates with the Assistant” in the Salesforce Help.