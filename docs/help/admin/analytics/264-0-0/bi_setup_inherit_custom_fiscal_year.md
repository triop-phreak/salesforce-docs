---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be748b6eb94bad3a82968fe6ca0c18b324d812fc75a87193beec555d85c4f2a4
title: Enable Custom Fiscal Year Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_setup_inherit_custom_fiscal_year.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_setup_inherit_custom_fiscal_year.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 682ed8023a41a071bfb393092b990519363c0ef0af948055d8788ee114f04d97
description: To inherit custom fiscal years in CRM Analytics, first enable the setup option for your org.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Enable Custom Fiscal Year Support

To inherit custom fiscal years in CRM Analytics, first enable the setup option for your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

1. From Setup, enter Analytics in the Quick Find box, then select **Settings**.
2. Select **Inherit the custom fiscal year defined in Salesforce Setup**, and then click **Save**.
    
    When selected, CRM Analytics displays fiscal date values and filters based on the custom fiscal year defined in Salesforce Setup. When unselected, CRM Analytics bases date values and filters on a standard fiscal year.
3. Choose which date to base fiscal year on.
    1. **End Date**—If your fiscal year starts in April 2020 and ends in March 2021, your fiscal year is 2021.
    2. **Start Date**—If your fiscal year starts in April 2020 and ends in March 2021, your fiscal year is 2020.
4. Click **Save**.

CRM Analytics inherits the custom fiscal years defined in Salesforce. Custom fiscal year data and functionality, including fields suffixed `_Fiscal`, becomes available on a per-dataset basis after each dataset’s dataflow runs. After inheriting custom fiscal years, users can work with fiscal data in SAQL queries and new fiscal filter and group options appear in Dashboards, like “Fiscal Year” and “Fiscal Quarter”.