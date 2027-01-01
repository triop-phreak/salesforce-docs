---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37a7fc6345a55d0466e268ce59f328cd81a9df52b179f9a2c7fe098dd1c09766
title: Define Billing Milestones
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_milestone_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_milestone_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9975d64b7a706ede132de3cbedc9c037cb6566f864a8f9583008e3dc3769f8d
description: Milestone billing is a flexible billing method where customers are billed at specific project checkpoints.
products:
  - Revenue Cloud
release: "264"
---
# Define Billing Milestones

Milestone billing is a flexible billing method where customers are billed at specific project checkpoints.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

## Methods to Create Billing Milestone Plans

Create billing milestone plans and milestone plan items from billing treatments and apply them to one or more products.

You can also create a billing milestone plan directly for an order product when the milestone requirement is specific to that product.

- **[Method 1: Configure Billing Milestones Using Billing Treatments](https://help.salesforce.com/s/articleView?id=ind.billing_milestone_treatment_and_item_create.htm&release=264.0.0&type=5)**  
    Create billing milestone plans and billing milestone plan items from billing treatment and billing treatment items and apply them to one or more products. This method is ideal when multiple products follow the same milestone billing pattern. You can edit the billing milestone plans for individual order products without affecting the billing treatment.
- **[Method 2: Create Billing Milestone Plans and Plan Items](https://help.salesforce.com/s/articleView?id=ind.billing_milestone_create.htm&release=264.0.0&type=5)**  
    Create billing milestone plans, and then create billing milestone plan items to specify how billings are scheduled based on the completion of specific project milestones throughout the lifecycle of the order product.