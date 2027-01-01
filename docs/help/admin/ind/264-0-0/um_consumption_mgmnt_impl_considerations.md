---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a4e9e08a1445a99f4626fc3d88368bbc2143abbb182036d570767ecf2f28384
title: Consumption Management Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_consumption_mgmnt_impl_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_consumption_mgmnt_impl_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a882bd5f950c600185dfe52d6247d677eae6b06d43b1d78c1aca514938a5de26
description: Here are the key things to consider when you use Consumption Management for your organization.
products:
  - Revenue Cloud
release: "264"
---
# Consumption Management Considerations

Here are the key things to consider when you use Consumption Management for your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Billing license</a></td></tr></tbody></table>

- Usage management creates empty usage, ratable, and liable summary records in advance, but only up to the active billing period. For example, if an asset's effective period is from July 1, 2025, to June 30, 2026, and you trigger the Orchestrate Usage flow on April 9, 2026, the system generates zero-value summaries only through the April 2026 billing period. It doesn't create summaries for May or June until you run the flow again in those respective months.
- Usage Summary records are created only when the liable summary period term is longer than the ratable summary period term and the ratable summary period term is longer than the usage summary period term.
- The timestamp on the transaction journal records is in the Coordinated Universal Time (UTC) time zone.
- To view transaction journal entries, the Standard User profile must have Read access to the Quantity, Quantity Unit, Transaction Amount, Start Date, and End Date fields on the Transaction Journal object.
- To maintain the accuracy of transaction journal data, set the scale to 6 for the Quantity field of the Transaction Journal object.
- Consumption Management uses these Data Processing Engine definitions:
    
    - Generate Usage Summary
    - Generate Ratable Summary
    - Generate Liable Summary
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note To use the Create Usage Summary definition, set field-level security for all the fields on the Transaction Journal object. See [Field Permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US).
- When a usage entitlement account record isn't processed after it's created, the billing period start date and end date fields default to December 31, 1969, 4 PM PST. The system uses January 1, 1970, 12 AM GMT as a placeholder to indicate that the record is unprocessed. The fields update with the correct values after the Create Summary flow is triggered.
- If an order is assetized with a start date earlier than the date the order was created, you must run the Call Entitlement Refresh Service standard flow to refresh the active transaction usage entitlements. You must also call the flow for the back-dated products that are part of group segments. Usage entitlement buckets aren’t refreshed for expired segments.
- Consumption Management considers only the date of an asset, regardless of the time the product is ordered. For example, if a customer buys a mobile plan at 3 PM on October 10, 2025, the order start date and time is October 10, 2025, at 3:00 PM. However, Consumption Management considers the start date for that asset to be October 10, 2025, at 12:00 AM.
- If you encounter issues with the usage liable summary, such as the overage amount shown is zero, ask your Salesforce admin to enable Null Measure Handling. See [Enable Null Measure Handling](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_enable_null_measures.htm&type=5&language=en_US).
- In orgs that use multiple currencies, match the currency of the user who runs the Generate Liable Summary Data Processing Engine definition to the currency of the Salesforce admin. If those currencies don't match, the definition fails. We don't recommend running the definition as the integration user, because that user can have only one currency in an org.

#### See Also

- [Orchestrate Usage Management Flow Stages](https://help.salesforce.com/s/articleView?id=ind.um_usage_orchestration_flow_stages.htm&release=264.0.0&type=5 "The Orchestrate Usage Management flow with its subflows processes consumption data in various stages.")