---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 81a5e75aac2b2a5bf92c39e0927d2b1c6fbd021c7970f524d1e726f88532a833
title: Automation Credits Usage and Rates
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/usage-home/automation-credits-usage-and-rates.md
canonical_url: https://docs.mulesoft.com/usage-home/automation-credits-usage-and-rates
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e1e63b59dc3954215cc0500698991751b637b742a2902aa9fe6a064328c9f6c4
description: MuleSoft Documentation Site
products:
  - Usage Reports
latest: true
---
---
product: Usage Reports
keywords: automation credits, mulesoft automation, credit usage, billing, account summary, usage rates, monthly email reports
---

# Automation Credits Usage and Rates

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Your MuleSoft Automation subscription plan includes a quota of Automation Credits that depletes as
you create and execute automations.

## Subscription Plan

Credit usage rates differ for different subscription plans. See the article that corresponds to your
subscription plan in this table:

<table><colgroup><col> <col></colgroup><thead><tr><th>Subscription Plan</th><th>Conversion Rate Sheet</th></tr></thead><tbody><tr><td><p>Automation Starter<br>Automation Advanced<br>Automation for vCore/Core<br>MuleSoft Integration Starter<br>MuleSoft Integration Advanced<br>MuleSoft Integration Unlimited<br>MuleSoft for Flow Integration - Enterprise Edition<br>MuleSoft for Flow Integration - Performance Edition<br>MuleSoft for Flow Integration - Unlimited Edition</p></td><td><p><a href="https://docs.mulesoft.com/usage-home/mulesoft-automation-credits-3-0">MuleSoft Automation Credits 3.0</a></p></td></tr><tr><td><p>Automation Starter<br>Automation Advanced<br>Automation for vCore/Core<br>Additional Automation Credits</p></td><td><p><a href="https://docs.mulesoft.com/usage-home/mulesoft-automation-credits-2-0">MuleSoft Automation Credits 2.0</a></p></td></tr><tr><td><p>MuleSoft - Automation<br>MuleSoft - Automation - (Gold, Platinum, Titanium Edition)<br>MuleSoft - Automation for Salesforce<br>MuleSoft - Automation for Salesforce - (Gold, Platinum, Titanium Edition)<br>MuleSoft - Automation - Additional Credits (100)<br>MuleSoft - Automation - Additional Credits (100) - (Gold, Platinum, Titanium)</p></td><td><p><a href="https://docs.mulesoft.com/usage-home/mulesoft-automation-credits-1-0">MuleSoft Automation Credits 1.0</a></p></td></tr></tbody></table>

## Usage Types

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Product</th><th>Metric Description</th><th>Usage Details</th></tr></thead><tbody><tr><td><p>Composer</p></td><td><p>Composer task: Any discrete action executed on a Composer connector, including but not limited to read, create, update, and delete.</p></td><td><p>Calculated on a per action basis and aggregated as the total number of tasks completed within a billing cycle.</p></td></tr><tr><td rowspan="2"><p>RPA (Robotic Process Automation)</p></td><td><p>RPA bot minutes: The total duration (in minutes) spent running process automations across all active bot sessions.</p></td><td><p>Calculated by tracking active execution time. Parallel bot sessions, multi-bot processes, and test-phase runs each count toward total bot minutes.</p></td></tr><tr><td><p>RPA API Calls: Programmatic HTTP/REST requests used to trigger, monitor, or manage RPA bot workflows from external applications.</p></td><td><p>Calculated on a per-request basis by summing all individual API calls made to the RPA Manager or RPA Bot API.</p></td></tr><tr><td><p>Intelligent Document Processing (IDP)</p></td><td><p>IDP Document Pages: A single physical or digital document page processed by IDP document actions.</p></td><td><p>Calculated per page processed (each page of multi-page documents counts separately). IDP actions executed by RPA consume document pages and corresponding RPA Bot Minutes.</p></td></tr><tr><td><p>MuleSoft for Flow: Integration</p></td><td><p>Integration Tasks: A discrete execution of integration capabilities within Salesforce Flow.</p></td><td><p>Calculated in real time per individual task execution, enabling immediate monitoring and aggregation of total consumption.</p></td></tr></tbody></table>

## MuleSoft Automation Credits

A quantity of Automation Credits is included with certain MuleSoft Services, with the specific
entitlement indicated on the Usage Details table on the Order Form for such Services. Automation
Credits are consumed as you create and execute automations based on the rates in the following
table. While MuleSoft Automation Credits 1.0 uses a conversion-based model, MuleSoft Automation
Credits 2.0 and 3.0 use multiplier rates. Credit usage rates differ by subscription plan. Refer to
the column that corresponds to your credit system.

> [!IMPORTANT] As of February 18, 2026, Flow Orchestration is included for customers in Enterprise
> and higher editions. For customers on other editions, the
> [General Flow Limits](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5)
> apply.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Usage Type</th><th>MuleSoft Automation Credits 3.0</th><th>MuleSoft Automation Credits 2.0</th><th>MuleSoft Automation Credits 1.0</th></tr></thead><tbody><tr><td><p><strong>Flow Orchestration Runs</strong></p></td><td><p>Included for Enterprise and higher editions. For other editions, the <a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&amp;type=5" target="_blank" rel="noopener">General Flow Limits</a> apply.</p></td><td><p>100 automation credits per run. Included for Enterprise and higher editions. For other editions, the <a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&amp;type=5" target="_blank" rel="noopener">General Flow Limits</a> apply.</p></td><td><p>Not Available</p></td></tr><tr><td><p><strong>IDP Document Pages</strong></p></td><td><p>30 credits per page.</p></td><td><p>30 credits per page.</p></td><td><p>5 pages per credit.</p></td></tr><tr><td><p><strong>Integration Tasks</strong></p></td><td><p>2 credits per task.</p></td><td><p>2 credits per successful task.</p></td><td><p>Not Available</p></td></tr><tr><td><p><strong>MuleSoft for Flow: IDP</strong></p></td><td><p>30 credits per page.</p></td><td><p>Not Available</p></td><td><p>Not Available</p></td></tr><tr><td><p><strong>RPA Bot Minutes</strong></p></td><td><p>Not Available</p></td><td><p>80 credits per RPA Bot minute.</p></td><td><p>2 RPA Bot minutes per credit.</p></td></tr><tr><td><p><strong>RPA API Calls</strong></p></td><td><p>Not Available</p></td><td><p>2 credits per successful call to the RPA Manager or RPA Bot API.</p></td><td><p>100 Bot API calls per credit.</p></td></tr><tr><td><p><strong>Composer Tasks</strong></p></td><td><p>Not Available</p></td><td><p>2 credits per task.</p></td><td><p>50 tasks per credit.</p></td></tr></tbody></table>

> [!NOTE] Quoting rules generally prevent you from holding both MuleSoft Automation credits 2.0 and
> 3.0 simultaneously. However, if you have both MuleSoft Automation credits 2.0 and 3.0, the system
> sends all usage data to the Digital Wallet to provide a single, centralized view of consumption.

## Viewing Usage and Billing

The method for viewing usage and handling billing varies based on the type of Automation purchase.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Usage Type</th><th>Usage Visibility</th><th>Frequency</th></tr></thead><tbody><tr><td><p>MuleSoft Automation Credits 3.0</p></td><td><p>Digital Wallet (and optionally IDP and RPA usage in Anypoint Usage Reports)</p></td><td><p>See your daily and monthly usage in Digital Wallet.</p></td></tr><tr><td><p>MuleSoft Automation Credits 2.0</p></td><td><p>IDP and RPA usage in Anypoint Usage Reports</p></td><td><p>See your Automation Credits in Monthly Account Summary Emails.</p></td></tr><tr><td><p>MuleSoft Automation Credits 1.0</p></td><td><p>IDP and RPA usage in Anypoint Usage Reports</p></td><td><p>See your Automation Credits in Monthly Account Summary Emails.</p></td></tr></tbody></table>

## Monthly Account Summary Emails

Salesforce sends usage-based billing reports to every MuleSoft Composer, Intelligent Document
Processing (IDP), and Robotic Process Automation (RPA) customer on the 10th day of each month. By
default, Salesforce sends these emails to the account’s billing contact.

For more information about the reports, the list of recipients, and other details, see the
[Monthly Account Summary Email FAQ](https://help.salesforce.com/s/articleView?id=000390885&type=1).

## See Also

- [MuleSoft Automation Credits 3.0](https://docs.mulesoft.com/usage-home/mulesoft-automation-credits-3-0)

- [MuleSoft Automation Credits 2.0](https://docs.mulesoft.com/usage-home/mulesoft-automation-credits-2-0)

- [MuleSoft Automation Credits 1.0](https://docs.mulesoft.com/usage-home/mulesoft-automation-credits-1-0)

- [Digital Wallet–Enabled Consumption-Based Products](https://help.salesforce.com/s/articleView?id=xcloud.wallet_enabled_products_rate_cards.htm&type=5)
  (Salesforce Help)
