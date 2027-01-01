---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d14fe61aa23cac49d78654d7ca0e456b95c2b5543e0d21e24c47094e4599ace7
title: Referring Sources Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_report_visits_referring_sources.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_report_visits_referring_sources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e7b0f1840ba91fccbe1ff88d8e30873620a7031db356c6110866e06b6c83975
description: Personalization starts the moment a visitor arrives on your site, so you want to know how they got there. Use the Referring Sources report to view how people arrived on your site so that you can customize your messaging for each visitor.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Referring Sources Report

Personalization starts the moment a visitor arrives on your site, so you want to know how they got there. Use the Referring Sources report to view how people arrived on your site so that you can customize your messaging for each visitor.

![Referring Sources report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_report_visits_referring_sources.png)

To attract visitors, you can use the information in the Referring Sources Report. Say for example your highest referring source is Facebook, but it has the highest bounce rate, and visitors referred by Facebook spend the least amount of time on your site. You can design a campaign to provide a second-chance message with a special call to action for those visitors.

The Referring Sources report supports two views.

 
| Option | Description |
| --- | --- |
| Summary view | See key statistics on visitors referred by top sources. To see date, time, and revenue details, hover over the graph. |
| List view | Group data by referring sources such as domain or search term, UTM code, or location. You see information such as bounce rate, average visit duration, number of pages viewed, and average and total revenue. To export the data to a CSV file, click **Export**. |

To see the Group By and Summary View, enable **Catalog Settings** > **Revenue Tracking**. Otherwise, only the List view is visible.

The Referring Sources report includes this information.

 
| Value | Description |
| --- | --- |
| Name | Where visitors originated |
| Revenue | Revenue attributed to visitors from the source |
| Visits | Number of visits from the source |
| RPV | Revenue per visit |
| Percentage of total revenue | Percentage of total revenue attributed to visitors from the source |
| Bounces | Visits with a single page view |
| Bounce rate | Bounces divided by total visits |
| Average visit duration | Average length of time a visitor spends on the site |
| Average pages | Average number of pages viewed by visitors to the site |

#### See Also

- [Report Categories](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_report_categories.htm&release=264.0.0&type=5 "Marketing Cloud Personalization provides reports that cover a number of categories. These reports provide metrics about user-focused activities, results and goal completions, customer visits and engagement, and metrics to help manage your Marketing Cloud Personalization product consumption.")
- [How to Access Reports](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_report_access.htm&release=264.0.0&type=5 "Access Personalization reports to view sophisticated yet easy-to-understand analytics, statistics, and attribution metrics. By default, Personalization shows the Reports Dashboard as the first page.")