---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3bc1318f127ef25c8112aac3d2a9a2d885190f92e8cfbeaedf9639e009a9033
title: Know Your Rating Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/know_your_rating_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.know_your_rating_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2942a63b0d3a70d407de9d9cd928350e4210c65d625cc779b27cf06183ef55a
description: Understanding the distinctions between Default Rating Procedure and Negotiable Rating Procedure is key to optimizing your billing processes in Salesforce. Each procedure caters to different scenarios, from straightforward volume-based pricing to complex, usage-driven negotiations.
products:
  - Revenue Cloud
release: "264"
---
# Know Your Rating Procedures

Understanding the distinctions between Default Rating Procedure and Negotiable Rating Procedure is key to optimizing your billing processes in Salesforce. Each procedure caters to different scenarios, from straightforward volume-based pricing to complex, usage-driven negotiations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Default Rating Procedure

Use Default Rating Procedure for straightforward, standard rating requirements. It primarily uses volume-based rating, where pricing is directly determined by the quantity of a resource or service consumed. Rates are natively configured and managed directly within Rate Management. The default template uses volume-based pricing but you can easily customize procedures for tier-based rating. Default Rating Procedure is ideal for scenarios where consumption doesn't require granular tracking within Salesforce Usage Management.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Consider a cloud storage provider. For most standard customers, they offer a simple volume-based rating model. Customers are rated at a flat rate per unit of storage consumed within a billing period. The provider sets the rates directly within Rate Management. When a customer's monthly storage usage is reported, Default Rating Procedure automatically calculates the total charge by multiplying the total consumed quantity by the predefined rate. This procedure consistently applies the same rate per unit regardless of the total volume consumed.

## Negotiable Rating Procedure

Negotiable Rating Procedure provides advanced flexibility, particularly for complex consumption models, custom contracts, and dynamic pricing. This procedure operates with Usage Management. It applies rates based on the data defined in asset rate card entries within Usage Management, meaning that the actual, granular usage data drives the rating calculation. Negotiable Rating Procedure supports both negotiated and non-negotiated scenarios, adapting to unique consumption patterns, specific customer agreements, or real-time pricing adjustments. This procedure requires that detailed usage events are captured and processed through Usage Management, which then informs the rating process.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Consider a software-as-a-service (SaaS) company providing a platform with various features, some of which are usage-based, such as API calls or heavy data processing. For large enterprise clients, the company often negotiates custom contracts including specific rates for peak usage times, discounts for committed annual usage, or variable rates based on the type of API call. These detailed, customized terms are stored in the client's created records, whereby every specific action is tracked by Usage Management. Negotiable Rating Procedure then reviews these individual usage events and applies the exact rates and discounts defined by the client. This helps with highly precise billing that accounts for all the nuances of their custom agreement and actual consumption patterns.