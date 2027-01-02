---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98f00b5e9a45664d7494e674c6b7dbeace8976f946135dd1ee8018d7aa4dc0c4
title: Enable App Analytics on Your Second-Generation Managed Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/appexchange/app-analytics/app-analytics-enable-2gp.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/app-analytics-enable-2gp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7330007e71cacf7d6ae1140ae523e23e12da7cb527cd3ce46dbd0235e7a274d8
products:
  - AppExchange
---

# Enable App Analytics on Your Second-Generation Managed Package

Activate AgentExchange App Analytics on your second-generation (2GP) managed package to access AgentExchange App Analytics package usage logs and subscriber snapshots. Package usage summaries are available by default.

## Before You Begin

| Required Editions                                                                         |
| ----------------------------------------------------------------------------------------- |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions. |

| User Permissions Needed                                   |                                                                                             |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| To access packages and package versions:                  | Read on Packages, Package Versions                                                          |
| To request and retrieve AgentExchange App Analytics data: | Create, Read, Edit, Delete, View All, and Modify All on the AppAnalyticsQueryRequest object |

To ensure that you’re running the latest version of Salesforce CLI and its plug-ins, run `sf update` and `sf plugins update`.

1.  Activate App Analytics on your managed 2GP package. `sf package update --package "Your Package Alias" --enable-app-analytics`

    To deactivate App Analytics on your managed 2GP package, run this CLI command. `sf package update --package "Your Package Alias" --no-enable-app-analytics`

2.  For any additional package that you want App Analytics data for, repeat step 1.
