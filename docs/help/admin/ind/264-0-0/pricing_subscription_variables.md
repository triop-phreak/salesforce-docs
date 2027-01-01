---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ef961efee7b67d8d52d6ce88310ee266a958805152e704477acab0281931fc7
title: Common Proration Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_subscription_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_subscription_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b49194fc76be25ad5966477e32e1bcc4a3d7c440c283c9c54b3f44a023db499
description: These examples demonstrate how various proration settings impact the final subscription price for a product with a Selling Model Type of TermDefined.
products:
  - Revenue Cloud
release: "264"
---
# Common Proration Examples

These examples demonstrate how various proration settings impact the final subscription price for a product with a Selling Model Type of TermDefined.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

## Key terminologies

- `AlignToCalendar`: The billing period starts on the first day of the calendar period (e.g., the 1st of the month for monthly subscriptions, or January 1st for annual subscriptions). If a business wants all monthly subscriptions to be billed from the 1st of the month, they would set this to AlignToCalendar.
- `Anniversary`: The billing period starts on the subscription start date (the Effective From date).
- `DayOfPeriod:` The billing period starts on a specific day of the month (and specific month for annual subscriptions) defined by the administrator. The parameters `Start Proration Day` and `Start Proration Month` are relevant and used only if `Start Proration Period = DayOfPeriod`.
- `EndOfPeriod`: The billing period starts on the last day of the period.

- **[Annual Proration Examples](https://help.salesforce.com/s/articleView?id=ind.pricing_annual_proration_examples.htm&release=264.0.0&type=5)**  
    Demonstrates how the system calculates pricing based on a yearly billing cycle.
- **[Semi-Annual Proration Examples](https://help.salesforce.com/s/articleView?id=ind.pricing_semi_annual_proration_examples.htm&release=264.0.0&type=5)**  
    Demonstrates how the system calculates pricing based on 6-month billing intervals.
- **[Quarterly Proration Examples](https://help.salesforce.com/s/articleView?id=ind.pricing_quarterly_proration_examples.htm&release=264.0.0&type=5)**  
    Demonstrates how the system calculates pricing based on 3-month billing intervals.
- **[Monthly Proration Examples](https://help.salesforce.com/s/articleView?id=ind.pricing_monthly_proration_examples.htm&release=264.0.0&type=5)**  
    Demonstrates how the system calculates pricing based on a monthly billing cycle.
- **[Annual Proration Examples for Leap Years](https://help.salesforce.com/s/articleView?id=ind.pricing_annual_proration_examples_for_leap_years.htm&release=264.0.0&type=5)**  
    Review calculations for annual billing cycles, and learn how the total days adapt to leap years. Salesforce Pricing uses a specific design convention to handle end-of-month anniversary dates. Rather than relying on simple date increments, Salesforce Pricing adjusts period end dates to accommodate the presence or absence of February 29 so that it calculates full periods logically based on date availability.
- **[Monthly Proration Examples for Leap Years](https://help.salesforce.com/s/articleView?id=ind.pricing_monthly_proration_examples_for_leap_years.htm&release=264.0.0&type=5)**  
    Review calculations for monthly billing cycles, and learn how the total days adapt to leap years and varying month lengths. For a monthly product selling model, Salesforce Pricing anchors exactly to the numerical start date. If an anniversary subscription starts on the 29th, 30th, or 31st, and that exact date doesn't exist in the following month, Salesforce Pricing uses a design convention: it aligns the next period to the latest available day of that subsequent month. All full periods behave as "month-end to month-end minus one.
- **[Weekly Proration Examples](https://help.salesforce.com/s/articleView?id=ind.pricing_weekly_proration.htm&release=264.0.0&type=5)**  
    Demonstrates how the system calculates pricing based on a 7-day billing cycle, for subscription and consumption products.