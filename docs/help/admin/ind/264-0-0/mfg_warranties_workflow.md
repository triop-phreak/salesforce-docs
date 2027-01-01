---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81cad6291d5bdd27c5671a43a7c2fbe48ee5b5378f7c69f90116faabb76fa349
title: Workflow for Warranty Lifecycle Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c20be733cd618775fddef6cbf8bfa329c716daba1ae6e1c8c2c66405970e3cb7
description: Salesforce admins enable the Warranty Lifecycle Management feature, configure warranty rules and service standards, set up claims processes, and assign permissions. Users can submit, track, and adjudicate warranty claims through streamlined interfaces and automated processes.
products:
  - Manufacturing
release: "264"
---
# Workflow for Warranty Lifecycle Management

Salesforce admins enable the Warranty Lifecycle Management feature, configure warranty rules and service standards, set up claims processes, and assign permissions. Users can submit, track, and adjudicate warranty claims through streamlined interfaces and automated processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Prepare Your Org for Warranty Lifecycle Management

Turn on Warranty Lifecycle Management features in Setup.

See [Enable Features for Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_enable_features.htm&language=en_US).

## Configure Permissions

Assign the [required permissions](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_permission_sets.htm&type=5&language=en_US) to users that need to set up and use Warranty Lifecycle Management.

## Manage Warranties and Service Standards

Define warranty eligibility rules and entitlements for products, product families, and assets. Specify warranty terms related to labor, parts, and expenses. Create and standardize service standards for consistent warranty operations, ensuring all service criteria such as product defects and labor efforts are covered. See [Manage Warranties and Service Standards](https://help.salesforce.com/s/articleView?id=ind.mfg_for_service_warranty_admin.htm&type=5&language=en_US)

## Capture Warranty Claims

Configure claims capture by setting up the Claim, Claim Item, Claim Coverage, Claim Coverage Payment Details, and Claim Participant objects. Enable partners and distributors to submit warranty claims via the Manufacturing Experience Cloud site. Manufacturers can create claims on behalf of partners as needed. See [Capture Warranty Claims](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claims_information.htm&type=5&language=en_US)

## Adjudicate Warranty Claims

Enable warranty claim adjudicators to review detailed claim information, including defective assets, causal parts, warranty coverages, and associated expenses. Configure the Claims record page for manual adjudication and automate adjudication workflows using Flow Builder and Business Rules Engine to improve accuracy and efficiency. See [Adjudicate Warranty Claims](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claim_adjudication.htm&type=5&language=en_US)

## Manage Supplier Recovery Claims

Set up supplier recovery processes to request reimbursements for defective parts under supplier contracts. Clearly define supplier recovery terms in contracts. Suppliers can review and adjudicate recovery claims through the Experience Cloud site. See [Supplier Recovery Management](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_suppliers_manage_claims.htm&type=5&language=en_US)

## Set Up Analytics for Warranty Lifecycle Management

Deploy Analytics for Lifecycle Management by assigning permissions, enabling CRM Analytics, and creating and sharing the analytics app with your users. Use analytics dashboards to track warranty claims, adjudication times, and supplier recoveries. Analyze trends to optimize warranty programs and improve customer satisfaction. See [Deploy and Use CRM Analytics for Warranty Lifecycle Management](https://help.salesforce.com/s/articleView?id=ind.mfg_analytics_deploy_use_warranty_analytics_dashboards.htm&type=5&language=en_US).