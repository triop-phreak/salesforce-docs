---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 726d8391da76d044dd1538e5abe50c6e80ba8517cdf0cd014af2e1973a964716
title: Embedded Dashboards in Net Zero Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_analytics_embedded_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_analytics_embedded_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6645ea3c3e7ffadb4e2f14b7c81db64426152aaae91679989ac90cc2780f0a54
description: The Net Zero Analytics app includes dashboards that Salesforce admins can embed in specific Lightning Experience pages.
products:
  - Net Zero
release: "264"
---
# Embedded Dashboards in Net Zero Analytics

The Net Zero Analytics app includes dashboards that Salesforce admins can embed in specific Lightning Experience pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where <span>Net Zero Cloud</span> is enabled</td></tr></tbody></table>

Embedded Dashboards    
| Dashboard | Description | Page to Embed | Filter String |
| --- | --- | --- | --- |
| Audit dashboard | Analyze your carbon emissions, verify the accuracy of the emissions data, and ensure that the measures taken by your organization are effective. | Embedded as a tab in Net Zero app page | Not Required |
| Carbon Credit Allocation and Emissions dashboard | Get insights into the overall carbon credits allocation for the year to understand the allocation progress. | Embed the dashboard on the assets record page | Required |
| Climate Action dashboard | Compare the current emissions with the historic and forecasted emissions based on emissions scope and total emissions. Analyze the emissions based on the source and country. | Embedded as a tab in Net Zero app page | Not Required |
| Climate Action Embedded dashboard | Analyze the emissions based on the source and country. | Embed the dashboard on the home page of Net Zero Cloud app | Not Required |
| Emissions Forecast dashboard | Compare the current emissions with the historic and forecasted emissions based on emissions scope and total emissions. | Embed the dashboard on the assets record page | Required |
| Program Initiatives Analysis dashboard | Assess the performance of program initiatives in meeting emission reduction targets by comparing their actual emissions reduction achievements. | Embed the dashboard on the programs record page. | Required |
| Program Initiative Enrollments Analysis dashboard | Evaluate the performance of program initiative enrollments in achieving emission reduction targets by comparing actual emissions reduction achievements. | Embed the dashboard on the programs initiative record page. | Required |
| Program Analysis dashboard | Analyze the impact of various programs on emission reduction and gain insights into the emission reduction potential for each program, program initiative, and enrollment. | Embedded as a tab in Net Zero app page | Not Required |
| Scope-wise Emissions dashboard | Analyze the distribution of carbon credits across scope 1, scope 2, and scope 3 emissions. | Embed the dashboard on the assets record page | Required |
| Stationary Asset Environmental Source dashboard | Analyze the carbon emissions from stationary assets for a specific year. | Embedded as a tab in Net Zero app page | Not Required |
| Vehicle Asset Emissions Source dashboard | Analyze the carbon emissions from vehicle assets for a specific year. | Embedded as a tab in Net Zero app page | Not Required |

#### See Also

- [Embed Net Zero Analytics Dashboards](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_embed.htm&type=5&language=en_US)
- [Configure CRM Analytics Apps for Net Zero Cloud by Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_easy_guided_setup.htm&type=5&language=en_US)