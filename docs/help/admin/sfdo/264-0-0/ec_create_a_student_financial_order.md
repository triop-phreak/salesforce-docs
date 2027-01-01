---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a981fbd41325ac7ddbc64d792a248e06bfdf21c319ba5b4f50da40da5f799800
title: Create a Student Financial Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_a_student_financial_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_a_student_financial_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 205d7e6852c06c0361d35eea89997b260ef65677b70b2f362c9faaaadbaa1778
description: Create an academic order for one or more learners with the Salesforce provided Create Learner Order invocable action.
products:
  - Education
release: "264"
---
# Create a Student Financial Order

Create an academic order for one or more learners with the Salesforce provided Create Learner Order invocable action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud, <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;language=en_US&amp;type=5#revenue_licenses_areas_and_features__billing_features_by_license" target="_blank">Revenue Cloud Advanced, and the Revenue Cloud Billing licenses</a>.</td></tr></tbody></table>

The Create Learner Order invocable action creates:

- An order for a given learner
- An associated academic order for a given learner and academic term

You can incorporate the action into your organization's workflow using flows, business APIs, and [OmniStudio Flexcards](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_flexcards_24388.htm&type=5&language=en_US).

To use the action for bulk calculations, we recommend using a flow and [batch management](https://help.salesforce.com/s/articleView?id=ind.concept_batch_management.htm&type=5&language=en_US).