---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c4f9e32253b805ce7acd6e6ec190b39f1e98e4caf9be71aa18a3bf9bc9ef1f8
title: Considerations for Setting Up Workato Integrations with Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_workato_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_workato_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a632877aba2d16ff1acf9f830aa4756d69eb89d456bd0b22d53b17ff2a939c2f
description: Review important considerations before you set up third-party data integrations with Workato for Salesforce Spiff.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Considerations for Setting Up Workato Integrations with Salesforce Spiff

Review important considerations before you set up third-party data integrations with Workato for Salesforce Spiff.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Limitations

- You can’t update translator fields after you’ve started syncing data with a webhook mapping.
- The setup steps don’t cover how to set up fields for any specific data connector because each third-party connector’s settings are different.
- Salesforce Customer Support can’t help with specific error resolution, setup, or configuration because Workato is third-party software that's independent from Salesforce Spiff.
- To connect Salesforce Spiff to another application through Workato, purchase a Salesforce Spiff - Additional Connector subscription. This subscription is a separate purchase from your Spiff seats. Each subscription entitles you to one connection between Spiff and another application. Salesforce doesn't continuously monitor connector usage, but reserves the right to review your usage at any time. If you use more connectors than your contract includes, Salesforce can increase your costs or restrict your access.
- Each subscription includes two connectors: one for the Spiff side of the connection and one for the other application. You are responsible for procuring, implementing, and maintaining any application to which Workato connects. Salesforce does not guarantee the viability or availability of any specific connection. See the [Workato Integration Library](https://www.workato.com/integrations) for more information.
- Each Salesforce Spiff - Additional Connector subscription includes a limit of 3 million Workato tasks per annum, on a pro-rated basis. A task is a unit of work that Workato uses to measure compute, such as transforming, sending, or retrieving a record. If you use more than 3 million tasks per annum per subscription, Workato access may be restricted if you continue to exceed the limit after receiving notice from Salesforce. See [Tasks](https://docs.workato.com/en/recipes/tasks.html) in the Workato docs for more information.

## Environment

Before you get started, work with your stakeholders to create a strategy for importing data into Spiff.

After you purchase a specific third-party connector, an admin user can access Workato and set up the data source for the connector.

Users log in to Workato with their Spiff credentials. To give a user access to Workato, go to Users from the Admin menu. Click the user’s name to open the user profile and turn on the Workato option.

![Option to turn on user access in Workato](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_workato_user_enable.png)

## Normalized Tables

To sync data with an external data source, map Spiff basic tables to normalized tables from the data source. Basic tables calculate generic commissions, and normalization helps you organize data into a consistent format and eliminate redundancy.

These normalized tables are the most common in Salesforce Spiff.

- Users, which lists reps assigned to plans for calculating commissions
- Accounts, which lists payees
- Deals, which lists sales closed by a rep for an account, usually with products
- Products, which lists products sold
- Line\_items, which describes how products sold in deals
- ConversionRate, which provides default currency conversion and automatically normalizes data when you manually upload an object

The Users table is the most important normalized table. Spiff has multiple prebuilt relationships and behaviors for the Users data table and allows only one normalized Users table per instance. The Users table must include a field for name, role, email, and external\_id.

Normalized tables populate related normalized records in data sources. For example, normalize mappings for the Deals or Opportunities tables so you can easily reference related accounts or users in data sources.

For line-by-line rules, normalized records also include a link from the statement to the record in the data source.

![Statement with link to the external data source](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_workato_normalized_tables.png)