---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a03d2ea4d3fd7522d560a6ec0c30d36dcc66cc4b751d6a817ff92a1306c63e03
title: Enable App Analytics on Your First-Generation Managed Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/app-analytics-enable-1gp.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/app-analytics-enable-1gp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac885f06c73d9abce66f20d47bab43da158e918d9b2e406e68bcc23a2934f1ea
products:
  - AppExchange
---

# Enable App Analytics on Your First-Generation Managed Package

Activate AgentExchange App Analytics on your first-generation (1GP) managed package to access AgentExchange App Analytics package usage logs and subscriber snapshots. Package usage summaries are available by default.

Audience: ISV Partners

## Before You Begin

| Availability                                                                              |
| ----------------------------------------------------------------------------------------- |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions. |

| User Permissions Needed                                   |                                                                                             |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| To access packages and package versions:                  | Read on Packages, Package Versions                                                          |
| To request and retrieve AgentExchange App Analytics data: | Create, Read, Edit, Delete, View All, and Modify All on the AppAnalyticsQueryRequest object |

1.  Log in to your packaging org.

2.  Click the **gear icon** ![The Setup menu gear icon](https://developer.salesforce.com/media/pkg1_dev/gear.png), and select **Setup**.

3.  In the Quick Find box, enter `package`, and select **Package Manager**.

4.  Find your package, and click **Edit**.

5.  Check **Enable AgentExchange App Analytics**.

6.  Save your work.

## Next Steps

For full documentation on available App Analytics data and query best practices, read [Get Started with AgentExchange App Analytics](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/app_analytics_intro_2gp.htm) in the _Second-Generation Managed Packaging Developer Guide_.
