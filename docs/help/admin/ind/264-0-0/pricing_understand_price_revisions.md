---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 254c69e6f5381cfd8e95cbc5ff2b048792da9202486a3f34ef85d223469454ea
title: Understand Price Revisions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_understand_price_revisions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_understand_price_revisions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93450fe5f39826c2eeb24731e520d6601482147ea038e0cd56e0d841db5a1aa1
description: Price revisions are adjustments to the price of goods or services. For a sales rep, understanding these changes is crucial, as they provide a clear and logical justification for a new price during a renewal. These changes, whether increases (uplifts) or decreases, help companies respond to market shifts, control costs, and maximize revenue. Revisions aren't random; they're typically triggered by pre-planned schedules, shifts in economic indicators, or contractual terms, which allow a sales rep to frame a price adjustment as a pre-agreed condition rather than a surprise demand.
products:
  - Revenue Cloud
release: "264"
---
# Understand Price Revisions

Price revisions are adjustments to the price of goods or services. For a sales rep, understanding these changes is crucial, as they provide a clear and logical justification for a new price during a renewal. These changes, whether increases (uplifts) or decreases, help companies respond to market shifts, control costs, and maximize revenue. Revisions aren't random; they're typically triggered by pre-planned schedules, shifts in economic indicators, or contractual terms, which allow a sales rep to frame a price adjustment as a pre-agreed condition rather than a surprise demand.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

A common economic trigger is the Consumer Price Index (CPI), which gives a sales rep a powerful, objective tool for these discussions. Adjusting prices based on CPI is a primary way for businesses to handle inflation, ensuring their pricing keeps pace with the rising costs of goods and labor. By referencing a shared economic reality like the national CPI, a sales rep can depersonalize the price increase, anchoring the conversation in factual data and turning a potentially difficult negotiation into a transparent discussion about sustainability and fair value.

To make informed decisions about price revisions, you must understand two key entities.

**Price Revision Policies**. A price revision policy is a company's formal set of guidelines and formulas for modifying the prices of its products or services. It ensures that price adjustments are applied consistently and are based on predefined business rules rather than arbitrary decisions.

This policy can be applied at different levels: either granularly to a specific product or line item, or comprehensively across all products and services within an entire contract or quote. The policy's core is its formula, which often uses the Consumer Price Index (CPI) to account for inflation. These adjustments are typically made upon contract renewal, though they can also be performed annually on a separate schedule.

**Index Rates**. Using an index rate in pricing is a structured way to automatically adjust prices based on an external economic benchmark, most commonly the Consumer Price Index (CPI), which measures inflation. This data-driven approach ensures price changes are accurate and consistent. Its implementation depends on two key factors: using an official data source, like that from a national agency, and setting an update frequency. While annual updates offer predictability, more frequent adjustments, such as monthly, are common in high-inflation economies to keep pace with rising costs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Custom profiles may not have access to these entities or its’ associated fields. Contact your Salesforce admin for help.