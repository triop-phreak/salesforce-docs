---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2dd9968c5a4bf42b7360e42c38e2cf29f5b7aefe00e68c704a4dcab962f74a6
title: Set Up Ramp Deals for Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_considerations_for_group_ramps_for_usage_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_considerations_for_group_ramps_for_usage_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e867ba3a23b757cd061a4219fc78f45e609b84bd9d57e0b0a7ddbf5b42b3ad1b
description: After prerequisites are complete, here's the end-to-end setup flow.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Ramp Deals for Groups

After prerequisites are complete, here's the end-to-end setup flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license, the Revenue Cloud Advanced license, or the Revenue Cloud Billing license</a>.</td></tr></tbody></table>

## Step 1: Complete the Prerequisites

Complete all steps in [Prerequisites: Ramp Deals for Groups](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_ramp_deals_for_groups.htm&language=en_US). Turn on Enable Groups in Quotes and Orders, Clone Quotes and Orders, and Ramp Deals for Groups in Quotes and Orders. Optionally turn on Multiple Ramp Schedules Per Transaction and Trial Segments for Group Ramp Schedules.

## Step 2: Configure the Product Discovery Flow

Use the Discover Products flow to select a catalog and then add products from the catalog to their associated record pages. The Discover Products flow is readily available with Product Discovery, and you can customize the flow beyond the available capabilities to meet your business needs. For more information, follow steps 5 to 7 in [Prerequisites: Ramp Deals for Groups](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_ramp_deals_for_groups.htm&language=en_US).

## Step 3: Configure the Transaction Line Editor

In Setup, [add the Sales Transaction Line Editor component to quote and order page layouts](https://help.salesforce.com/s/articleView?id=ind.qocal_customize_transaction_line_editor.htm&language=en_US) and configure it to show the required segment and group fields as described in the prerequisites.

## Step 4: Create Ramp Schedules

In Setup, find and select **Revenue Settings**. In Set Up Flow for Creating Ramp Schedules, provide the API name of the flow to use when creating a ramp schedule. This setting unlocks segment selection, letting sales reps add products to the current segment only or to current and subsequent segments.

## Step 5: Test

Create a quote or order with ramp deals for groups to verify the setup works as expected.