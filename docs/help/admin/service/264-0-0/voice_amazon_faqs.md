---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b66281c0212169f26c24d5c8d8f638f183bf6cb603499da42453632201e8519a
title: Frequently Asked Billing Questions for Salesforce Voice with Amazon Connect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_amazon_faqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_amazon_faqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b41851b74104aca489e884dbff8ba85afc1645e429bef6cd76f3744eef3b25ce
description: To learn more about billing for Salesforce Voice with Amazon Connect (formerly Service Cloud Voice with Amazon Connect), review these frequently asked questions.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Frequently Asked Billing Questions for Salesforce Voice with Amazon Connect

To learn more about billing for Salesforce Voice with Amazon Connect (formerly Service Cloud Voice with Amazon Connect), review these frequently asked questions.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

## When can I expect my invoice?

For IVR utterances and Service Cloud Voice minutes, you receive an invoice only if you exceed your annual purchased allowance. You receive a monthly statement about Voice minutes and IVR utterances consumption through email.

![ivr utterances report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_ivr_report.png)

If your consumption exceeds your contractual Voice minutes or IVR utterances, you receive an overage invoice through an email.

![overage invoice](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_ivr_overages.png)

For telephony minutes, we tabulate usage charges monthly in arrears and send invoices within the first 5-10 days of the following month. The invoice specifies any applicable taxes and government fees.

![telephony minutes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_telephony_minutes.png)

## How can I pay my invoice?

For telephony minute invoices, you can pay with a wire transfer or check only.

For Salesforce Voice minutes or IVR utterance invoices, you can pay with any payment method.

## When will I receive the invoice for the balance of the month if my telephony invoice is for a partial month?

During any month in which your telephony service is partially covered by two agreements, the service dates in the invoice show for the service period up until the end date of the first (expiring) agreement only, but the charges are for the full month. You might have two agreements in the same month if one contract is expiring and a second contract covers the balance of the month, which happens with renewals and extensions.

## Do telephony minutes invoices apply to courtesy contracts?

Yes, telephony minutes are billed monthly in arrears for all customers, regardless of whether the contract is a courtesy or not.

## What are these additional taxes and regulatory fees on my invoice?

Starting March 1, 2025, the bill for US-based customers may include emergency calling (911/988) fees for Amazon Connect, billed monthly in arrears. Emergency calling fee calculations vary by jurisdiction. Most areas base fees on outbound-enabled claimed phone numbers (lines), while some charge for all claimed phone numbers. Fees are generally charged for each phone number. For implementations with hundreds or thousands of claimed numbers, these fees can add up.

Assessment of emergency calling fees are in line with state, county, and city regulations. For US customers, fees for emergency calling are determined by the Salesforce billing address associated with your AWS account by default. We recommend that US customers [update their AWS subaccount billing address to use their company address](https://help.salesforce.com/s/articleView?id=005108661&type=1&language=en_US). For customers outside the US, make sure your [tax registration is accurate](https://help.salesforce.com/s/articleView?id=service.voice_setup_confirm_tax_registration.htm&release=264.0.0&type=5 "After your Amazon Web Services subaccount is created, confirm your company’s tax registration number for the subaccount.") so that you are invoiced appropriately. To learn more about these and other telecommunications taxes and fees, see this AWS guide: [Telecommunication Services](https://aws.amazon.com/tax-help/telecommunications-services/).

## How do I view a breakdown of the invoices I have received?

Use our reports to get a detailed breakdown of your invoices.

[Salesforce Voice Minutes Report](https://help.salesforce.com/s/articleView?id=service.voice_amazon_salesforce_reports.htm&language=en_US&type=5#voice_amazon_scv_minutes_report): The report provides details about the historical consumption patterns of your Voice minutes.

[Service Cloud IVR Report](https://help.salesforce.com/s/articleView?id=service.voice_amazon_salesforce_reports.htm&language=en_US&type=5#voice_amazon_scv_ivr_report): The report provides details about your IVR utterances consumption.

[Salesforce Voice Usage and Cost Report](https://help.salesforce.com/s/articleView?id=service.voice_amazon_salesforce_reports.htm&language=en_US&type=5#voice_amazon_telephony_minutes_report): The report provides details about your telephony minutes consumption. You can also export this report to CSV for an in-depth analysis.

## Why have my telephony charges increased this time even though my call volumes and contact centers have remained almost the same?

Even if your call volumes and contact centers have remained consistent, telephony charges can vary from month to month due to several factors such as variations in international calls versus domestic calls, inbound or outbound call volume variances, and phone number type changes such as migrating from a DID (Direct Inward Dialing) number to a toll-free number. See [Best Practices for Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_call_best_practices.htm&type=5&language=en_US) for more information about how these factors affect your telephony charges.

For in-depth information about your telephony minutes invoice, see the Voice Usage and Cost Report available in [Salesforce Reports for Amazon Connect Usage and Billing](https://help.salesforce.com/s/articleView?id=service.voice_amazon_salesforce_reports.htm&type=5&language=en_US).

## I opted into Amazon Connect Customer for the AI features. How does this affect my billing?

When you enable Amazon Connect Customer, your telephony usage for that Amazon Connect instance is billed at 2.1× the standard base rate. These charges reflect the additional AI capabilities provided by Amazon Web Services and are applied to your Salesforce platform minutes consumption.

Your total platform minutes are calculated using this formula:

Total Platform Minutes = Standard Minutes + (AI Minutes × 2.1)

For example, if you use 300 minutes in a month with Connect Customer turned on the entire time, you consume 630 platform minutes (300 × 2.1 = 630).

If you turn Connect Customer on and off during the month, only the minutes from the period it is turned on are multiplied by 2.1.

Here's an example.

- Standard contact center minutes (Connect Customer turned off for the first 10 days): 100 minutes
- AI contact center minutes (Connect Customer turned on for the last 20 days): 200 minutes
- Calculation: 100 + (200 × 2.1) = 100 + 420 = 520 platform minutes
- You consume 520 Salesforce platform minutes total, even though only 300 actual minutes were used.

For more information about Amazon Connect Customer, see [Connect Customer Overview](https://help.salesforce.com/s/articleView?id=service.voice_connect_customer_overview.htm&release=264.0.0&type=5 "Amazon Connect Customer is an Amazon Web Services (AWS) offering that brings AI capabilities to your Salesforce Voice with Amazon Connect experience.").

## What are these extra services showing up in my Voice Cost and Usage report?

Depending on your usage and any additional services SKU you have purchased, extra AWS services are listed in your report and in your monthly invoice. You are charged for these services only if they have a corresponding non-zero value in the charge column.

## Why am I being billed for overages?

If your cumulative contractual [Salesforce Voice minutes or IVR (Interactive Voice Response) utterances](https://help.salesforce.com/s/articleView?id=service.voice_amazon_how_billing_works.htm&type=5&language=en_US) exceed at any point in time, that is, you use more Voice minutes or IVR interactions than what is included in your plan, you are billed for overages.

To avoid overages in the future, use the [Salesforce Voice Minutes Report](https://help.salesforce.com/s/articleView?id=service.voice_amazon_salesforce_reports.htm&language=en_US&type=5#voice_amazon_scv_minutes_report) to monitor your monthly invoice and keep track of the remaining Salesforce Voice minutes.

## That’s fine, but I do not want to wait till the end of the month to view my utilized Salesforce Voice minutes report. What can I do?

Use the [Salesforce Voice Minutes Report](https://help.salesforce.com/s/articleView?id=service.voice_amazon_salesforce_reports.htm&type=5&language=en_US), which provides consumption data dating back 2 days. You can combine this information with your monthly Voice minutes for a better understanding of your utilization.

## I still think I am being overcharged. What is wrong?

Your charges and consumption are aggregated across your Salesforce orgs in which you created contact centers, both production and sandbox orgs. Check whether any other orgs and contact centers are showing data related to Voice minutes or telephony minutes that can be leading to higher invoices for you.

Review your configuration to make sure that you have configured the entities correctly, because incorrectly configured entities, although not used in calls, can result in charges. Incorrectly configured queues and callbacks can contribute to your voice minutes consumption. For example, incorrectly configured queue wait times and callbacks can contribute to outliers such as high queue wait times.

For more information about Amazon Connect metrics, see the [list of metrics](https://docs.aws.amazon.com/connect/latest/adminguide/historical-metrics-definitions.html).

If you still believe you are being overcharged, contact Salesforce Customer Support for more information.