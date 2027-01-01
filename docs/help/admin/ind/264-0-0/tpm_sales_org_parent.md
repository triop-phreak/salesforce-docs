---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8b206b9c8f5b6a5c4e4572e43ecae9f05e636b09591dbaa74089894351ccdb6
title: Manage Multiple Markets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_sales_org_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_sales_org_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8663a8e34451979b8b3fc62c638601379cde368d20122d83c9c1abf277e44a78
description: Use sales organizations to segment data, business processes, and configurations by market, such as by geography or account team, without creating separate Salesforce orgs.
products:
  - Consumer Goods
release: "264"
---
# Manage Multiple Markets

Use sales organizations to segment data, business processes, and configurations by market, such as by geography or account team, without creating separate Salesforce orgs.

You can group data according to geography, product division, or account team setup.

For example, you can create a sales organization for each country that you do business in or to segment your master data, such as accounts and products, and transactional data such as promotions and claims.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example Alpine Group operates in several European countries. Each country has different products, retail channels, go-to-market strategies, and business processes. You can manage these multiple markets by either using a dedicated Salesforce org for each country or having one European Salesforce org and creating a separate sales organization for each country.

When you use a Salesforce org for each country, you must set up and maintain permissions and policies individually for each org. In contrast, when you use multiple sales organizations under a single Salesforce org, you can manage these markets as a single business.

![Option 2 for managing multiple markets](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/sales_org_2.png)

Typically, a key account manager (KAM) is assigned to one sales organization, and business admins are assigned to multiple sales organizations. A user can access only the data for the sales organizations that they’re added to.

A sales organization can include up to four languages. When you create a promotion record for a sales organization, you can write the descriptions in any of its configured languages. If you enter a description in a language that isn’t configured, it’s translated into the sales organization’s default language.

- **[Considerations for Choosing a Salesforce Org Strategy](https://help.salesforce.com/s/articleView?id=ind.tpm_sales_org_strategy.htm&release=264.0.0&type=5)**  
    You have three strategies to choose from when you set up Salesforce orgs with Trade Promotion Management (TPM).
- **[Create a Sales Organization](https://help.salesforce.com/s/articleView?id=ind.tpm_sales_org_create_sales_org.htm&release=264.0.0&type=5)**  
    Use a sales organization to segment your data according to geography, product division, or account team. For example, you can create a sales organization for each country that you do business in and define the details, such as currency, language, and products.
- **[Calendars](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_custom_calendars_parent.htm&release=264.0.0&type=5)**  
    Business years define the annual time frame for your sales organization. You can align your business year with the Gregorian calendar, or have business years range from 360 to 380 days and begin on any chosen day of the month.
- **[Weekday Share Profiles](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_weekday_share_profile_overview.htm&release=264.0.0&type=5)**  
    A weekday share profile (WDSP) distributes KPIs, such as baseline volume, across the days of a week or subperiods, based on how promotions previously performed.