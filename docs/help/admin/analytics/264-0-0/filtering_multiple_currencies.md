---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4e97d146e126378824237a8576e1e2d04bde6ebdaef885ec67422d2daef8ddf
title: Tips for Filtering on Multiple Currencies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/filtering_multiple_currencies.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.filtering_multiple_currencies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17af11879bf043283d0d47bd1f159efae19d9e22ce146d9252d3c36bcb0c4049
description: Tips for filtering on currency fields when your organization uses multiple currencies.
products:
  - Cross Cloud
release: "264"
---
# Tips for Filtering on Multiple Currencies

Tips for filtering on currency fields when your organization uses multiple currencies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

If your organization uses multiple currencies, follow these tips to create more effective filters:

- Use the Currency field to find items with a particular currency. For example, Opportunity Currency equals AUD finds opportunities with amounts in Australian dollars.
- Prefix currency amounts with a currency code, such as Annual Revenue greater than USD 50000000.
    
    Without the currency code, all amounts are assumed to be in the user's currency. For example, if the user's currency is U.S. dollars, Annual Revenue greater than 50000000 means 50 million U.S. dollars.
    
    If the user's currency is invalid, the corporate currency is used.
    
    From Setup, enter Manage Currencies in the Quick Find box, then select **Manage Currencies** to obtain the currency codes.
- All amounts are converted to the corporate currency for comparison. For example, Annual Revenue greater than USD 50000000 finds accounts with revenue greater than 50 million U.S. dollars. This would include an account with revenue of 114 million Australian dollars, which is the equivalent of 60 million U.S. dollars, assuming a conversion rate of 1.9.
- Amounts in reports are shown in their original currencies, and report totals are displayed in your personal currency. You can change the currency used for report totals by clicking **Show** | **Currencies**. For any amount, you can also choose to display the “converted” column (for example, “Annual Revenue (converted)”), which will show amounts in the currency you select from the Display Currencies Using drop-down list.

#### See Also

- [Notes about Filtering on Types of Fields and Values](https://help.salesforce.com/s/articleView?id=analytics.notes_on_entering_filter_criteria.htm&release=264.0.0&type=5 "Keep these tips in mind when filtering on text fields, date fields, numeric values, picklist values, and blank or null values.")