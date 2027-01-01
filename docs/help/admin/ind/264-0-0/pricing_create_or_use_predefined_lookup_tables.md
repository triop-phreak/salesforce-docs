---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77ccbb477c6b6e0c8c8b0924818d2c926eada540c3d69a700dd8550d3cff3444
title: Decision Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_create_or_use_predefined_lookup_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_create_or_use_predefined_lookup_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83b111b640bafccf21cea0cbebebdc351acefa54370d3287c84a78e93d593394
description: Decision tables are essential as they match your input values with the input rows in a decision table, returning the matching row’s output pricing element that uses it in a pricing procedure.
products:
  - Revenue Cloud
release: "264"
---
# Decision Tables

Decision tables are essential as they match your input values with the input rows in a decision table, returning the matching row’s output pricing element that uses it in a pricing procedure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

Decision tables provide a structured, efficient, and maintainable way to manage complex pricing logic without needing to hardcode numerous conditional statements. You can centralize and organize these rules into a clear, tabular format using decision tables. The tabular format makes it easy to see all the conditions applied and their corresponding outcomes at a glance. This transparency helps in understanding why a particular price was derived and makes it easier to audit pricing decisions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

- We recommend that you use the **Advanced** decision table type instead of the **Standard** type.
- To avoid pricing errors from exceeding the lookup input limit, set **Usage Type** to **Pricing** when you create a decision table.

When working with decision tables, you'll map various variables.

- Input Rule Variables: These refer to the input from the selected decision table.
- Output Rule Variables: These refer to the output from the selected decision table.
- Input Variables: These refer to the input provided by the pricing element.
- Output Variables: These refer to the output generated from the pricing element.
- Additional Variables: These are custom output variables reflecting a pricing change. Their values can only be added using the Advanced mode (JSON) during simulation and are visible in the waterfall view.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note To enable multicurrency with active pricing procedures linked to predefined Salesforce Pricing decision tables, first deactivate the pricing procedure, then enable multicurrency, and finally reactivate the procedure. Similarly, to add the Currency field to a predefined decision table in a multicurrency org, you must deactivate the decision table, add the field, and then activate it.