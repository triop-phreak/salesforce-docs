---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09c7c41356434b11a5393ca9a58fc296157f64795a3718e5c20b0e7743616b3f
title: Analyze Product Return Reasons
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_analyze_product_return_reasons.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_analyze_product_return_reasons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2fd4a275740a87a1e09aa4535afbbc7cb55a36a535dd2d5915bfc387613afa2
description: Use Einstein to gather, analyze, and sort return data.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Analyze Product Return Reasons

Use Einstein to gather, analyze, and sort return data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before you can start analyzing returns, your admin must set up Return Insights. Return Insights requires your admin to [turn on Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US), [set up an admin user](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_walkthrough.htm&type=5&language=en_US), [connect the source Salesforce org to Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_crm_connection.htm&type=5&language=en_US), and [follow the setup steps](https://help.salesforce.com/s/articleView?id=commerce.om_return_insights.htm&release=264.0.0&type=5 "Use Einstein to identify products with high return rates and analyze the reasons that customers are retuning them.").

Einstein makes its call after the user selects a list of return products for analysis. Credits are spent depending on the results returned by Einstein.

1. In the App Launcher, find and select **Order Management**.
2. Click the arrow next to the Order Summaries tab and open the Return Insights tab.
3. Select up to 20 products, and click **Analyze**. Einstein analyzes customer return reasons and matches them to your configured return codes.
4. After matching returns to a return reason code, Einstein sorts and returns the data. The results show what percent each reason makes up of the total returns.
5. (Optional) To download your analysis, click **Download as CSV**.

After determining the most common or impactful return reasons, consider updating your product listings or store to decrease future return rates.

#### See Also

- [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US)
- [Einstein Generative AI and Trust](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_overview.htm&type=5&language=en_US)
- [Enable Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US)
- [Expand Extension for Return Insights](https://developer.salesforce.com/docs/atlas.en-us.order_management_developer_guide_html.meta/order_management_developer_guide_html/order_management_product_expand_extension_return_insights.htm)
- [Return Insights Setup](https://help.salesforce.com/s/articleView?id=commerce.om_return_insights_setup.htm&release=264.0.0&type=5 "You can complete most of the initial Einstein configuration using the Data 360 Setup Guide.")
- [Return Insights Overview](https://help.salesforce.com/s/articleView?id=commerce.om_return_insights.htm&release=264.0.0&type=5 "Use Einstein to identify products with high return rates and analyze the reasons that customers are retuning them.")