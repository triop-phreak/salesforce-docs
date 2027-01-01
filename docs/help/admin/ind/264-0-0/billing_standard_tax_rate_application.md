---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aaa6b91948c33b69778d73fa7b38465bfcbe1a54799c39bf877c9dc873281073
title: Understand How Revenue Cloud Determines and Applies Tax Rates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_standard_tax_rate_application.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_standard_tax_rate_application.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 867c5873c67a6070f6c6017f20a67d54388e2927e5e7e735dd998dcec5be934d
description: When you use the Revenue Standard Tax Engine, Revenue Cloud calculates taxes for transactions by matching the transaction record field values to the configured tax rates. These values include the shipping address, product code, legal entity, and currency ISO code. You can also match custom tax rate fields. Revenue Cloud uses the Revenue Standard Tax Entries decision table, or a cloned decision table that you associate with the tax engine, to perform this matching.
products:
  - Revenue Cloud
release: "264"
---
# Understand How Revenue Cloud Determines and Applies Tax Rates

When you use the Revenue Standard Tax Engine, Revenue Cloud calculates taxes for transactions by matching the transaction record field values to the configured tax rates. These values include the shipping address, product code, legal entity, and currency ISO code. You can also match custom tax rate fields. Revenue Cloud uses the Revenue Standard Tax Entries decision table, or a cloned decision table that you associate with the tax engine, to perform this matching.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

To match custom tax rate fields, see [Extend Your Revenue Standard Tax Engine](https://help.salesforce.com/s/articleView?id=ind.billing_extend_revenue_standard_tax_engine.htm&release=264.0.0&type=5 "Apply tax rates based on custom attributes, such as product category, customer attributes, or exemption criteria, without writing Apex code. Use a custom metadata type to map billing transaction fields to a cloned Revenue Standard Tax Entries decision table, and persist matched values on invoice and credit memo tax lines.").

## How Matching, Priority, and Application Basis Work

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

Revenue Cloud matches tax rates to transactions by using the Geo Country and Geo State records and their currency ISO codes. If your Salesforce org has [State and Country/Territory picklists](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklist_enable.htm&type=5&language=en_US) enabled, Revenue Cloud can immediately evaluate addresses on transactions against tax rate criteria.

If Geo Country and Geo State records aren’t available or are incomplete, enabling state and country/territory picklists and creating Geo Country and Geo State records can help ensure consistent ISO code usage. This improves address matching accuracy when Revenue Cloud determines applicable tax rates, especially in scenarios where tax rules depend on country or state-level location data. See [Enable State and Country/Territory Picklists](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklist_enable.htm&type=5&language=en_US), [Create Geo Countries for the Manual Salesforce Tax Solution](https://help.salesforce.com/s/articleView?id=commerce.comm_create_geocountries.htm&type=5&language=en_US), and [Create Geo States for the Manual Salesforce Tax Solution](https://help.salesforce.com/s/articleView?id=commerce.comm_create_geostates.htm&type=5&language=en_US).

Revenue Cloud processes all matching tax rates in the priority order defined on the tax rate record and creates individual tax lines for each applicable tax rate. The priority number determines the order in which tax rates are applied, with lower numbers indicating a higher priority. When both country and state tax rates apply, the priority controls which rate is calculated first. If multiple tax rates share the same priority, the tax rate record created first takes precedence. If no priority is specified, the tax rate is applied last. Similarly, if multiple tax rates have no priority specified, Revenue Cloud uses them in chronological order, with the tax rate created first taking precedence.

Revenue Cloud generates tax lines based on the defined tax rates. The tax can be a percentage of the charge amount for gross calculation, a percentage of the charge amount plus previously calculated taxes for net calculation, or a flat tax amount as defined in your tax rate.

## Multi-Currency and Single-Currency Considerations

Revenue Cloud handles tax calculation differently for single and multi-currency orgs.

- Single-Currency Org: In a single-currency org, the Revenue Standard Tax Entries decision table is created without the Currency ISO Code field. Tax rate matching considers only the tax code, legal entity, country ISO code, state ISO code, and product code.
- Multi-Currency Org: In a multi-currency org, the Revenue Standard Tax Entries decision table automatically includes the Currency ISO Code field. Tax rate matching considers tax code, legal entity, country ISO code, state ISO code, product code, and currency ISO code, ensuring accurate tax application for transactions created with different currencies.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note If you can’t view the Currency ISO Code field for a multi-currency org, manually add this field from the tax rate page layout.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If your Salesforce org changes currency configuration after initially setting up the standard tax, you must refresh the Revenue Standard Tax Entries decision table to ensure correct tax matching. Revenue Cloud updates the decision table structure based on your Salesforce org configuration after every refresh. When switching to multi-currency, the Currency ISO Code field is added. When switching to single-currency, the Currency ISO Code field is removed.