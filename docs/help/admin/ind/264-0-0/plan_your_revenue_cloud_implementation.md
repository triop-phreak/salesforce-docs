---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0ab31264200f70fd7b3d3c544392685f168a6b8f5caa766730b97919e36ebfd
title: Plan Your Revenue Cloud Implementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/plan_your_revenue_cloud_implementation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.plan_your_revenue_cloud_implementation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07f2882fb2931ba19aa47e6cf1fa7d4257cb8d23ac8be3e3163f724b08da6b0f
description: Learn how to gather business requirements, sequence feature deployment, set project milestones, import data, and work with your business users to successfully implement Revenue Cloud.
products:
  - Revenue Cloud
release: "264"
---
# Plan Your Revenue Cloud Implementation

Learn how to gather business requirements, sequence feature deployment, set project milestones, import data, and work with your business users to successfully implement Revenue Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note It's important to start with a solid foundation of knowledge before you start your Revenue Cloud implementation. If you haven't done so already, review [Build Your Revenue Cloud Implementation Team](https://help.salesforce.com/s/articleView?id=ind.construct_your_team.htm&release=264.0.0&type=5 "Success requires you to have the right people at the table when you prepare, plan, and implement Revenue Cloud for your business. Learn what job roles and areas of knowledge are important to grow and maintain within your organization.").

## Gather Requirements

Effective discovery and requirements gathering are paramount for a successful Revenue Cloud implementation. This phase helps your organization to lay the foundational understanding of your current state, desired future state, and the critical processes that drive your business.

This phase is not merely about collecting a list of "wants," but rather a deep dive into "why" those wants exist. It's a collaborative effort between the implementation team and key stakeholders from various departments, including sales, marketing, finance, operations, and IT. As part of this analysis, focus on identifying pain points, inefficiencies, and opportunities for automation and improvement.

Depending on your business, you might use all Revenue Cloud features or only some of them. As part of your planning, identify which features are necessary to fulfill your organizational goals. Many companies find success by implementing in stages, gradually building up to a fully realized Revenue Cloud solution.

Here are some key questions an organization should seek to answer:

- Sales, Pricing, & Quotes
    - How are products and services currently configured, priced, and quoted? What are the existing product catalog complexities (bundles, options, attributes)?
    - What are the current discount approval processes?
    - How are opportunities managed from lead to close?
    - What are the current sales team pain points related to quoting accuracy, speed, and complexity?
- Contract & Order Management
    - How are contracts generated, negotiated, and managed? What are the key clauses and terms?
    - How are orders created and fulfilled? What are the handoff points between sales, operations, and finance?
    - How are amendments, renewals, and cancellations handled?
- Billing & Invoicing
    - What are the current billing models (e.g., subscription, usage-based, one-time)?
    - What are the billing cycles and frequencies?
    - How are invoices generated, delivered, and reconciled?
    - What are your tax calculation and compliance processes?
    - How are payments processed and applied?
- Data & IT Systems
    - What are the current systems involved in the quote-to-cash process (CRM, ERP, billing systems, etc.)?
    - What data exists in these systems, and what is its quality?
    - What are the key integration points required for a seamless Revenue Cloud solution?
    - What are the data migration requirements from legacy systems?

## Plan Timeline & Implementation Scope

Think about major rollout milestones and start plotting a timeline. Try to schedule implementation activities when your team can work without distractions. Avoid things like a major product launch, annual conference, or extended travel.

The project’s timeline can expand or contract due to factors like:

- The scope of features and functionality your organization needs to implement.
- The level of feature customization needed.
- Online customer or partner portals.
- The effort required to extract, transform, and import your existing revenue and product data.
- Integration requirements with external data systems.
- The availability of subject matter experts, key stakeholders, and user acceptance testers.
- The experience of the project team with Saleforce technologies.
- The project’s budget allocation.

## Build Your Solution: A Phased Approach

Understanding the implementation sequence for Salesforce Revenue Cloud is crucial for a successful rollout. It's about strategically determining which features to configure and deploy first, second, and so on, especially since many features have interdependencies. Getting this sequence right helps you build a solid foundation, avoid rework, and accelerate your time to value.

While every organization's journey is unique, most Revenue Cloud implementations follow a logical progression:

1. Build Your Product Catalog. This is the foundation of your Revenue Cloud solution. Nearly all subsequent features depend on having your products clearly defined within a structured catalog.
2. Price Your Products and Define Your Pricing Model. Set up pricing tiers, volume pricing, subscription selling, and any pricing scenarios unique to your business.
3. Configure Your Sales Processes. Enable your sales reps to begin selling the products in your catalog by configuring quote, order, contract, and asset management workflows.

From this point, your implementation journey becomes more tailored, depending on which additional Revenue Cloud features align with your business goals and current priorities. For example, you might then set up:

1. Order Decomposition and Fulfillment Orchestration: For complex product bundles and services requiring a coordinated fulfillment plan.
2. Billing Procedures: To automate invoicing, tax calculation, and payment processing.
3. Consumption Selling Models: If your business offers usage-based pricing.
4. Customer and Partner Portals: To enhance self-service and collaborative selling.
5. Integration with External Systems: To coordinate processes between Revenue Cloud and your ERP.
6. Financial Reporting and Analytics: To gain deeper insights into your revenue streams.

Hopefully this summary helps you start thinking about your implementation sequence with more clarity. Of course, there's a lot more detail and additional features to explore along the way!