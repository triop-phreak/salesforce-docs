---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d9daf9d69a8841f465c73145d1bccabaea8a555b2966625486c99d0d90a2a77
title: "Examples: Configure Payment Retry Rule Sets and Retry Rules"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_setup_payment_retry_rules_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_setup_payment_retry_rules_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47a8241031923d3e97e8da1936aca8bec9e02871ffacaad7059d75b9cf576acd
description: Let’s explore a few examples for creating and configuring payment retry rule sets and rules.
products:
  - Revenue Cloud
release: "264"
---
# Examples: Configure Payment Retry Rule Sets and Retry Rules

Let’s explore a few examples for creating and configuring payment retry rule sets and rules.

## Create Org Default Payment Retry Rule Sets

Let’s say the Payments Admin at Acme Corp wants to create an org wide payment retry rule that retries all failed payments at regular intervals of six hours for a maximum of three attempts. To do this, the admin creates a new payment retry rule set with these details.

- **Name**: Acme\_Payment\_Retry\_Ruleset\_Default
- **Description**: Acme’s Org Default Retry Rule Set
- **Status**: Active
- **Default Rule Set**: Yes
- **Default Retry Interval Type**: Fixed
- **Default Maximum Retry Count**: 3
- **Default Interval Unit**: Hours
- **Default Interval Value**: 6

![Acme Corp’s org default payment retry rule set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_payment_retry_ruleset_default.png)

## Create Payment Retry Rules that Inherit Default Values of the Payment Retry Rule Set

Let’s say the Payment admin at SmartBytes wants to create a payment retry rule set with two payment retry rules for two different gateway error categories for the Stripe payment gateway. The payment retry rules inherit the same interval unit, type, and value as the payment retry rule set.

Let’s first create a payment retry rule set with these details and include the default values for retry interval type, interval unit, and interval value.

- **Name**: SmartBytes\_Payment\_Retry\_Ruleset
- **Description**: SmartBytes’ payment retry rule set that retries failed payments after the first, third, and fifth days.
- **Status**: Active
- **Default Retry Interval Type**: Staggered
- **Default Interval Unit**: Days
- **Default Interval Value**: 1,3,5

![SmartBytes’ payment retry rule set that retries failed payments after the first, third, and fifth days.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_smartbytes_payment_retry_ruleset.png)

Let’s now create the first payment retry rule for the Stripe payment gateway for an error category such as “Card Limit Decline”. To do this, click **New** on the Related tab of “SmartBytes\_Payment\_Retry\_Ruleset” rule set. Enter these details for the payment gateway, error category, and error code, and save your changes.

- **Payment Gateway**: Stripe3P
- **Payment Gateway Error Category**: Card Limit Decline
- **Payment Gateway Error Code**: expired\_card

When saved, the new payment retry rule (“PRR-000001002”) automatically inherits the retry interval type (“Staggered”), the interval unit (“Days”), and interval value (“1,3,5”) from the payment retry rule set.

![SmartBytes’ payment retry rule for card limit decline with default values for interval type, interval unit, and interval value inherited from the payment retry rule set.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_smartbytes_payment_retry_rule1.png)

Let’s now create the second payment retry rule for the Stripe payment gateway for an error category such as “Payment Processing Error”. To do this, click **New** again on the Related tab of “SmartBytes\_Payment\_Retry\_Ruleset” rule set. Enter these details for the payment gateway, error category, and error code, and save your changes.

- **Payment Gateway**: Stripe3P
- **Payment Gateway Error Category**: Payment Processing Error
- **Payment Gateway Error Code**: insufficient\_funds

When saved, the new payment retry rule (“PRR-000001003”) automatically inherits the retry interval type (“Staggered”), the interval unit (“Days”), and interval value (“1,3,5”) from the payment retry rule set.

![SmartBytes’ payment retry rule for payment processing error with default values for interval type, interval unit, and interval value inherited from the payment retry rule set.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_smartbytes_payment_retry_rule2.png)

## Create a Payment Retry Rule Set with Multiple Payment Retry Rules

Let’s say the Payment admin at SmartBytes wants to create a payment retry rule set with multiple payment retry rules for each payment gateway error category. The payment retry rule set is configured to retry failed payments at fixed intervals, but the payment retry rules are configured to retry failed payments at staggered intervals.

The admin creates a payment retry rule set with these details.

- **Name**: PRRS\_Fixed\_PRR\_Staggered\_S3P
- **Description**: SmartBytes’ payment retry rule set of fixed default interval type with multiple retry rules of staggered interval type
- **Use Alternate Payment Method**: Yes
- **Status**: Active
- **Default Retry Interval Type**: Fixed
- **Default Maximum Retry Count**: 5
- **Default Interval Unit**: Minutes
- **Default Interval Value**: 3

When saved, the payment retry rule set is configured with these details.

![SmartBytes’ payment retry rule set with fixed default interval type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_payment_retry_ruleset_fixed.png)

Let’s now create a payment retry rule for the Stripe payment gateway for an error category “Invalid Payment Details”. To do this, click **New** on the Related tab of “PRRS\_Fixed\_PRR\_Staggered\_S3P” rule set. Enter these details for the payment retry rule, and then save your changes.

- **Retry Interval Type**: Staggered
- **Interval Unit**: Minutes
- **Interval Value**: 1,2,3,4
- **Payment Gateway**: Stripe3P
- **Payment Gateway Error Category**: Invalid Payment Details
- **Payment Gateway Error Code**: payment\_method\_invalid\_parameter

When saved, the new payment retry rule (“PRR-000000722”) is created with the retry interval type (“Staggered”), the interval unit (“Minutes”), and interval value (“1,2,3,4”), overriding the default values of the payment retry rule set.

![A SmartBytes’ payment retry rule for Invalid Payment Details payment gateway error category](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_staggered_payment_retry_rule.png)

Similarly, you can create more payment retry rules for other payment gateway error categories of the Stripe3P payment gateway. The Related tab of the payment retry rule set displays the list of all payment retry rules created as part of the rule set.

![List of SmartBytes’ payment retry rules that are part of the payment retry rule set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_payment_retry_rules_staggered.png)