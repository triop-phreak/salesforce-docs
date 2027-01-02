---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c9041323ee7516f4803ca286c808c64458f95ab76d15b251d8908219934653f
title: Content Size and Performance
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/blueprint/bp_content_size_performance.md
canonical_url: https://help.tableau.com/current/blueprint/en-us/bp_content_size_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b151f960f9cd0935d275f75efc33f4a338b0064e6b3ab9d1889bb38bbe53617
description: Blueprint guidance on managing workbook and data source size to protect Tableau performance.
---
[Skip to main content](#main-content)

# Content Size and Performance

> [!TIP]
> 
> This content is part of Tableau Blueprint—a maturity framework allowing you to zoom in and improve how your organization uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment).

Performance is a shared responsibility in Tableau Server and Tableau Cloud because of the cumulative effects of slow dashboards and long-running extract refreshes can have on the entire system. Based on performance thresholds you define, you should work with users to improve performance to expectations. The dashboards below can be found in the [default administrative views](https://help.tableau.com/current/blueprint/en-us/bp_administrative_views.htm#default-administrative-views) on Tableau Server and Tableau Cloud. To access administrative views in Tableau Server or Tableau Cloud your [site role](https://help.tableau.com/current/server/en-us/users_site_roles.htm) must be set to either Server Administrator or Site Administrator Creator.  

1. What is the distribution of workbook and data source size? (Weekly)

![https://help.tableau.com/current/server/en-us/Img/adminview\_space.png](/tableau/current/en-us/blueprint/en-us/Img/bp_content_size_performance.png)

1. Tableau Server only: How long does it take for views to load? (Weekly) — Have you set a load time expectation to identify when a workbook is loading too slowly? Do you have an exception procedure in place?

![https://help.tableau.com/current/server/en-us/Img/adminview\_loadtime.png](/tableau/current/en-us/blueprint/en-us/Img/bp_content_size_performance_1.png)

1. How are extracts performing? (Weekly) — See the successes and failures of extracts and determine if you're experiencing long extract refresh times.

![https://help.tableau.com/current/server/en-us/Img/adminview\_extract.png](/tableau/current/en-us/blueprint/en-us/Img/bp_content_size_performance_2.png)

1. Tableau Cloud only: How are Bridge clients performing? (Weekly)

![https://help.tableau.com/current/online/en-us/Img/adminview\_bridge\_extracts.png](/tableau/current/en-us/blueprint/en-us/Img/adminview_bridge_extracts.png)

1. Are subscriptions delivered on time? (Weekly)

![https://help.tableau.com/current/server/en-us/Img/adminview\_nonextract.png](/tableau/current/en-us/blueprint/en-us/Img/bp_content_size_performance_3.png)

## Tableau Accelerators

[Tableau Accelerators](https://help.tableau.com/current/pro/desktop/en-us/accelerators.htm) are pre-built dashboards designed to help you get a jumpstart on your data analysis. Our collection of Accelerators includes two dashboards that administrators can use to improve dashboard load times at scale; read [more on the Tableau blog](https://www.tableau.com/blog/how-improve-dashboard-load-times-people-and-processes).  
  
Access the complete set of Accelerators on the [Tableau Exchange](https://exchange.tableau.com/) and in Tableau Desktop. Additionally, select Accelerators are available to use when you create a workbook in Tableau Cloud.