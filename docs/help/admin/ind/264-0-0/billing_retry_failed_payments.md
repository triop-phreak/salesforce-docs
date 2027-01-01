---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37fde791c412b205d27e999eaee9a4f4da0c6ce8a6538acbb708e075002cf7c6
title: Retry Failed Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_retry_failed_payments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_retry_failed_payments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31148b54445e5d62ac685d47dac2694e82a9b8dedf85a8c09082c888a410b2a2
description: Failed payments slow down cash flow and can lead to lost customers. When you enable automatic payment retries, Billing handles payment failures seamlessly and reprocesses each failed payment without manual intervention. You define a payment retry strategy that applies to all failed payments, with retry rules based on error categories such as insufficient funds or payment processing issues. For greater control and flexibility, you can define retry rules based on specific payment gateways and gateway-specific error codes. For each rule, you can configure the retry intervals that determine how often Billing can attempt to reprocess the failed payment. Additionally, you can set the maximum number of retry attempts, after which Billing either tries an alternate payment method or marks the payment request as failed.
products:
  - Revenue Cloud
release: "264"
---
# Retry Failed Payments

Failed payments slow down cash flow and can lead to lost customers. When you enable automatic payment retries, Billing handles payment failures seamlessly and reprocesses each failed payment without manual intervention. You define a payment retry strategy that applies to all failed payments, with retry rules based on error categories such as insufficient funds or payment processing issues. For greater control and flexibility, you can define retry rules based on specific payment gateways and gateway-specific error codes. For each rule, you can configure the retry intervals that determine how often Billing can attempt to reprocess the failed payment. Additionally, you can set the maximum number of retry attempts, after which Billing either tries an alternate payment method or marks the payment request as failed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

## Key Terms

Here are a few key terms used when configuring payment retry rules and rule sets for failed payments.

Payment Retry Rule Set

The retry rule set that contains the default retry settings to be applied when no specific rule matches. It also contains default org preferences for retry behavior.

Payment Retry Rule

One or more rules that define specific retry behavior for various failure scenarios. The payment retry rule defines the retry category, the payment gateway, and the payment gateway raw error code. It also includes information on specific retry intervals and maximum attempts on failed payment records.

Retry Interval Type

The regular or varied intervals of time when the payment batch run retries the failed payment records.

- **Fixed**: Sets a consistent time period between retry attempts. To retry at regular intervals of a few hours, minutes, or days, set the retry interval type as Fixed. For example, to retry every five days, set the retry interval type to Fixed and retry interval to 5.
- **Staggered**: Sets different intervals for each retry attempt. To retry at varied intervals of time, set the retry interval type as Staggered. For example, to retry every second, fourth, and sixth hour, set the retry interval type to Staggered and retry interval to 2,4,6.

Maximum Retry Count

The maximum number of retries attempted by the payment batch run on failed payment records

Interval Unit

The unit of time such as hours, days, or minutes based on which a payment batch run tries again the failed payment records

Interval Value

The single or comma-separated values that determine the fixed or staggered intervals at which the payment batch run tries failed payment records again

## Initial Setup

- **Define the Retry Rule Set**: [Create a payment retry rule set](https://help.salesforce.com/s/articleView?id=ind.billing_setup_payment_retry_rules.htm&release=264.0.0&type=5 "Payment retry rule sets specify how the failed payments must be retried based on the error codes across various retry categories. A payment retry rule set contains one or more payment retry rules. All payment rules in a payment retry rule set inherit the values of retry interval type, interval unit, and interval values, by default. You can, however, override the default values by specifying the same in the payment retry rule.") that defines your organization’s overall retry strategy. Define the rule set with relevant details such as the maximum retry count, interval value, interval unit, and a retry mode such as fixed or staggered. You can opt to use an alternate payment method in the last payment attempt when all previous attempts fail. A payment retry rule set acts as a parent record for a set of payment retry rules.
- **Define Retry Rules**: [Define one or more payment retry rules](https://help.salesforce.com/s/articleView?id=ind.billing_setup_payment_retry_rules.htm&release=264.0.0&type=5 "Payment retry rules define actionable parameters such as the maximum number of retries for the failed records and time intervals between subsequent retry attempts. Create payment retry rules specific to payment gateways and payment gateway error categories. All payment retry rules in a payment retry rule set inherit the default values for interval type, interval time, interval unit, and maximum retry count provided in the rule set. You can, however, override the default values of the payment retry rule set by specifying the values in the payment retry rule.") in the payment retry rule set. Create specific payment retry rules based on:
    
    - Payment gateway
    - Payment gateway error category
    - Payment gateway error code
    
    The settings such as maximum retry count, retry interval type, interval value, and interval unit that are defined in the payment retry rule set are automatically inherited by all payment retry rules in the rule set. But, you can override these values in the payment retry rules that are part of the rule set.
- **Set a default payment retry rule set**: Mark at least one rule set as active, and set it as the org default.
- **Turn On Retry Failed Payments setting:** [Enable the Retry Failed Payments feature](https://help.salesforce.com/s/articleView?id=ind.billing_setup_payments_configure.htm&release=264.0.0&type=5 "Set up Billing to automatically create payment schedules and payment schedule items for posted invoices, share payment accounts, retry failed payments, pass payment metadata via payment gateways, issue refunds, apply credits and payments to settle the balances of invoices or invoice lines, and automate dunning orchestration.") for your org on the Billing Settings page.

## Failed Payments Retry Process

When a payment fails, Billing retries the failed payment based on the retry behavior defined in the payment retry rule set and rules. Based on the next scheduled retry attempt defined in the retry rules, Billing continues to pick up failed payment schedule items until the retry attempts are exhausted or the payment succeeds, whichever is earlier.

If you opted to use an alternate payment method in the payment retry rule set, Billing uses the alternate payment method in the last attempt. For example, if the maximum retry count is 5, then the alternate payment method is used on the fifth retry.

For each payment schedule item, you can view the maximum retry count, payment retry value, and the next payment retry time in the payment schedule item record.

## Payment Retry Rule Resolution at Run Time

When a payment for a payment schedule item fails, Billing searches for a payment retry rule that matches the payment gateway error. If Billing doesn’t find a match, it gradually broadens the search.

- Billing looks for payment retry rules that match all three criteria–retry category, payment gateway, and raw error code.
- If no match is found, Billing searches for payment retry rules matching the retry category with the payment gateway, and then the retry category with raw error code.
- If no match is found, Billing searches for payment retry rules based only on the retry category.

If none of these searches find a match, Billing applies the default values from the payment retry rule set.

## Payment Method Application

Based on the maximum retry count, Billing automatically retries failed payments by using the payment method specified on the payment schedule item. However, if you opted to use an alternate payment method in the payment retry rule set, then Billing attempts the last retry by using the alternate payment method. Billing automatically selects the appropriate payment method based on recency and availability.

- If the failed payment method isn’t the account’s default payment method, then Billing uses the account default payment method.
- If the failed payment method is already the account’s default payment method, then Billing uses the most recently created payment method that’s different from the existing one.

## Payment Gateway Error Categories

A payment transaction sent across a payment gateway can fail due to multiple reasons such as insufficient funds, incorrect card information, or a connectivity issue. When you set up Billing for retrying failed payments, you can define payment retry rules for specific types of errors based on the failure reasons. For each payment retry rule, you can select from these predefined error categories.

 
| Error Category | Description |
| --- | --- |
| Card Limit Decline | Insufficient funds, exceeded spending limits, or other restrictions on the card. |
| Payment Processing Error | Payment account is invalid, closed, restricted, or the transaction was declined for reasons other than insufficient funds. |
| Invalid Payment Details | Missing or incorrect data such as incorrect card numbers, addresses, or currencies. |
| Security Failure | Security violations or issues such as fraud, risk, authentication, verification, and authorization. |
| Gateway Connection Error | Connectivity or communication errors between systems, including upstream gateway errors. |
| Internal Validation Error | An internal error occurred due to a validation failure even before the request was sent to the gateway. |
| Unknown Error | Payment gateway error code isn't recognized or isn't mapped to a specific category. |

- **[Create Payment Retry Rule Sets and Payment Retry Rules](https://help.salesforce.com/s/articleView?id=ind.billing_setup_payment_retry_rules.htm&release=264.0.0&type=5)**  
    Define payment retry rule sets and payment retry rules and configure Billing to automatically retry failed payments for specific error categories at various time intervals.
- **[Examples: Configure Payment Retry Rule Sets and Retry Rules](https://help.salesforce.com/s/articleView?id=ind.billing_setup_payment_retry_rules_examples.htm&release=264.0.0&type=5)**  
    Let’s explore a few examples for creating and configuring payment retry rule sets and rules.