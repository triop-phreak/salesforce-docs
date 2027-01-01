---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d6b030c5a2389ec084f1c512087f7542fa3fa915bc2419d5bde3428c244b6b9
title: Financial Summary Rollup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_fincl_summary_rollup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c3516aa442278c1bc7e1ea76a1984767a8457d5cb1708d5f9532f8e03612c5f
description: The Financial Summary Rollup feature is available in your org without installing the Financial Services Cloud managed package, which helps you aggregate financial information from Financial Services Cloud standard objects using predefined Data Processing Engine definitions.
products:
  - Financial Services
release: "264"
---
# Financial Summary Rollup

The Financial Summary Rollup feature is available in your org without installing the Financial Services Cloud managed package, which helps you aggregate financial information from Financial Services Cloud standard objects using predefined Data Processing Engine definitions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

Relationship managers often face challenges to provide personalized financial advice to clients due to scattered financial information across various objects. Aggregated financial summaries, such as total investment value, total liability value, total bank deposit value, total sum insured, and total policy count associated with a household or an account help relationship managers derive intelligent insights about their clients’ financial information so that they can provide customized financial advice to their clients.

Clone and customize the predefined Data Processing Engine definitions according to your client’s business requirements, and aggregate financial information for a household or for an individual account. Run these definitions periodically by using simple schedule-triggered flows. View the financial summary rollup results in a clear and organized format on a record details page.

Before you start, understand the end-to-end workflow and the key steps.

    
| STEP | ACTION | WHO | WHERE | RESULT |
| --- | --- | --- | --- | --- |
| 1 | Locate predefined Data Processing Engine definitions of process type Financial Summary Rollup | Admin | Data Processing Engine Setup page | A list of predefined Data Processing Engine definitions of process type Financial Summary Rollup |
| 2 | Clone and customize Data Processing Engine definitions according to your client's requirements | Admin | Data Processing Engine builder | Data Processing Engine definitions ready to be run |
| 3 | Create schedule-triggered flows and run Data Processing Engine definitions | Admin | Flow builder | The flows execute the associated Data Processing Engine definitions, and create aggregated financial summary values |
| 4 | Customize Lightning Pages to View Summary Rollup Results | Admin | Lightning page builder | Show aggregated financial information on a record details page |
| 5 | View summary rollup results on a record details page | Relationship managers | Record details page | View a client's aggregated financial information on a record details page |

## Explore and Learn

Watch this video to understand how to aggregate financial information from Financial Services Cloud standard objects.

If you aren’t able to watch the video in full screen, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/play_btn.png)Financial Summary Rollup](https://salesforce.vidyard.com/watch/qgwhryRgiqavSisxhbU8ND).

- **[Financial Summary Rollup Basics](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_basics.htm&release=264.0.0&type=5)**  
    Get to know the essentials about the Financial Summary Rollup feature. The Account Financial Summary object and predefined Data Processing Engine definitions are the key elements of Financial Summary Rollup. This feature is available in your org without installing the Financial Services Cloud managed package.
- **[Set Up Financial Summary Rollup](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_setup.htm&release=264.0.0&type=5)**  
    Begin by assigning users the necessary permission sets and object permissions. Enable Financial Summary Rollup. Next, clone and customize Data Processing Engine definitions based on business requirements. You can create a schedule-triggered flow to run the definitions periodically. Don't forget to customize Lightning pages to show the financial summary rollup results.
- **[View Summary Rollup Results](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_view_summary_rollup_results.htm&release=264.0.0&type=5)**  
    View summary rollup results on a record details page in a clear and organized format.