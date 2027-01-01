---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 321adaf98df9affc8a5ab51690e30424d0de49504a71c8d3957f656ecb4964e5
title: Glossary of Sales Engagement Reporting Terms and Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_reports_key_terms_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_reports_key_terms_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa63586d6ebcdf92dc3444079a99a2da6b9b1b0d08580bc639de4a61778e1b7c
description: Sales Engagement introduces several new terms and objects. Understanding these objects helps you make the most effective use of Sales Engagement reporting.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Glossary of Sales Engagement Reporting Terms and Objects

Sales Engagement introduces several new terms and objects. Understanding these objects helps you make the most effective use of Sales Engagement reporting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

Cadence

A structured sequence of actions that reps take to engage with targets.

Cadence Step

Each step in a cadence has its own record that defines specifics, such as the step name, the step type, any templates used, step comments, and more.

Cadence Step Tracker

The cadence step tracker keeps track of the current step and completed steps of a target. For reporting purposes, only the current step and last completed step are available. However, all cadence step tracker data can be queried for additional details.

Cadence Tracker

This is an object that tracks a target as it moves through a cadence. The tracker follows which step the target is on in the cadence and the outcome. The cadence tracker record is created when the target enters a cadence.

Engagement

Engagement is the interaction between a rep and a lead, contact, or person account. Sales Engagement tracks interactions like call results and, when enabled, emails engagement statistics like opens, sends, and click rates.

Target

A lead, contact, or person account that’s been added to a cadence.

For more information about querying Sales Engagement objects, see the [Trailhead: Write SOQL Queries](https://trailhead.salesforce.com/content/learn/modules/apex_database/apex_database_soql).