---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0595dfce8812d82bafbead09006c3e11094f2bd044384c3f4a6fa543ccf339c8
title: Set Up Revenue Quote Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_agentforce_quote_mgmt_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_agentforce_quote_mgmt_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b64b014414dbecba276ebc0f138d4f7c773493e1810ea48f81c77786c1229da9
description: To use additional features relevant to quotes, turn on the required features and assign permissions.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Revenue Quote Management

To use additional features relevant to quotes, turn on the required features and assign permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a> with the Agentforce Employee Agent add-on.</td></tr></tbody></table>

1. [Set Up Agentforce for Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&release=264.0.0&type=5 "To use the Revenue agent templates, configure the required Revenue and manage agent features and assign permissions.").
2. To improve the accuracy and relevance of product search results, [configure indexing](https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_search_options.htm&type=5&language=en_US). You can also turn on semantic search for broader matching. If semantic search doesn’t return the results you expect, turn it off and continue using indexed search.
3. Configure multiple currencies.
    1. [Set up multiple currencies for transactions](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_multiple_currencies.htm&type=5&language=en_US).
    2. From Setup, in the Quick Find box, find and select Flows.
    3. Under Flow Definitions, open the Add QuoteLineItem to Quote flow.
    4. Add a condition to the Get Product element that verifies whether the Currency ISO Code field is available on the product record.
    5. Open the Get Price Book Entry element.
    6. In the Filter Price Book Entry Records section, set the Condition Requirements field to All Conditions Are Met (AND).
    7. Click **\+ Add Condition**.
    8. Set the Product ID field to productId and the Currency ISO Code field to the currency you want to support.
        
        Specify the currency by using its ISO code.
4. To access the Consumption Management topic within the Revenue Quote Management template, turn on [rate management](https://help.salesforce.com/s/articleView?id=ind.rm_enable_rate_management.htm&language=en_US) and [usage management](https://help.salesforce.com/s/articleView?id=ind.um_enable_usage_management.htm&language=en_US).