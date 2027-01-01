---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cabda7dd8d66453c73291e137a036df69842b88a8e276e23811ab22902c9d0bf
title: Plan Your Customer Engagement Implementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_plan_your_implementation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_plan_your_implementation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60c243c47c6a5e095a2a01f672c67b2dde5a2f8a62c39d34eca6d4f0686057ec
description: Learn how to gather business requirements, sequence feature deployment, set project milestones, import data, and work with your business users to implement Customer Engagement successfully.
products:
  - Life Sciences
release: "264"
---
# Plan Your Customer Engagement Implementation

Learn how to gather business requirements, sequence feature deployment, set project milestones, import data, and work with your business users to implement Customer Engagement successfully.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Gather Requirements

Effective discovery and requirements gathering are paramount for a successful Life Sciences for Customer Engagement implementation. This phase helps your organization to lay the foundational understanding of your current state, future state, and the critical processes that drive your business.

This phase isn't merely about collecting a list of "wants," but rather a deep dive into "why" those wants exist. It’s a collaborative effort between the implementation team and key stakeholders from various departments, including sales, marketing, legal, medical, finance, operations, and IT. As part of this analysis, focus on identifying pain points, inefficiencies, and opportunities for automation and improvement.

Depending on your business, use all Life Sciences for Customer Engagement features or only some of them. As part of your planning, identify which features are necessary to fulfill your organizational goals. Many companies find success by implementing in stages, gradually building up to a fully realized Life Sciences solution.

Here are key questions for your organization to answer, grouped by the following topics.

## Customer Data and Segmentation Questions

- How do you currently maintain and verify healthcare professional (HCP) and healthcare organization (HCO) data such as National Provider Identifiers (NPIs), affiliations, and specialties?
- What data sources do you use (internal, third-party, claims, prescriber data)?
- How do you segment customers for engagement strategies (prescribing behavior, influence, specialties)?
- How do you identify and tier key opinion leaders, early adopters, and high-value accounts?
- What processes exist for data stewardship and maintaining customer hierarchies (HCO relationships)?
- How do you track customer preferences, interests, and therapeutic area focus?
- What consent management processes are in place for different engagement channels?

## Omni-Channel Engagement and Orchestration Questions

- What channels do you currently use to engage customers (face-to-face, remote, email, web, events)?
- How do you coordinate engagement across multiple brands and therapeutic areas?
- How do you determine the right channel mix for different customer segments?
- What processes exist for triggered or event-based engagement (new prescriptions, formulary changes)?
- How do you manage engagement frequency and prevent over-saturation?
- How do you personalize content and messaging based on customer insights?
- What measurement exists for channel effectiveness and customer response?

## Field Team Planning and Execution Questions

- How are territories designed and aligned (geography, accounts, therapeutic area)?
- What is the current process for activity planning (cycle planning)?
- How do field teams prioritize which customers to engage and when?
- What tools and processes support pre-call planning and research?
- How do you manage goals and objectives at the territory and individual rep level?
- What coordination is needed between different field roles (sales, MSL, patient support)?
- How do you handle territory changes, account reassignments, and coverage gaps?

## Visit and Interaction Management Questions

- How do field teams currently schedule and conduct customer visits?
- What information needs to be captured during interactions (discussion topics, customer needs, objections)?
- How do you track promotional vs. non-promotional (medical/scientific) interactions?
- What approval processes exist for interaction documentation and compliance review?
- What do you capture attendees at group presentations?
- What mobile capabilities are required for field teams (offline access, real-time updates)?
- How do you manage joint visits and cross-functional collaboration?

## Content and Resource Management Questions

- What types of content do teams use during engagements (detail aids, studies, patient resources)?
- How is promotional content approved and kept current?
- How do you track which content is used with which customers?
- What processes exist for medical/legal/regulatory (MLR) review and expiration management?
- How do you measure content effectiveness and customer engagement with materials?
- What customization or personalization is needed for different customer types?
- How do you distribute updates and new resources to field teams?

## Sample and Product Distribution Questions

- What products require physical samples vs. shipped?
- How are samples allocated and distributed to field teams?
- What tracking is required for sample transactions (batch numbers, expiration, attestation)?
- How do you manage sample inventory and reconciliation?
- What processes exist for handling recalls, returns, or expired products?
- How do you ensure compliance with sample accountability regulations?
- What signature capture and documentation is required?

## Medical Affairs and Scientific Exchange Questions

- How do medical science liaisons (MSLs) currently plan and document scientific exchanges with HCPs?
- What processes differentiate medical information requests from promotional interactions?
- How do you track unsolicited requests and off-label discussions?
- What coordination exists between MSLs and commercial teams (without inappropriate influence)?
- How do you manage publication planning and investigator-initiated studies?
- What processes exist for adverse event reporting from medical interactions?
- How do you measure medical affairs impact and stakeholder relationships?

## Analytics and Insights Questions

- What metrics do you currently track for engagement effectiveness?
- How do you measure customer sentiment, satisfaction, and relationship strength?
- What data do you use to understand prescribing behavior and market trends?
- How do you attribute commercial activities to business outcomes?
- What dashboards or reporting do field teams and leadership need?
- How do you generate next-best-action recommendations for field teams?
- What predictive analytics or AI capabilities would enhance engagement strategies?

## Compliance and Quality Questions

- What regulatory requirements govern customer interactions in your markets?
- How do you ensure field team adherence to promotional guidelines?
- What processes exist for monitoring and auditing field activities?
- How do you manage adverse event detection and reporting workflows?
- What training and certification tracking is required for field roles?
- How do you handle spend transparency and aggregate spend tracking (Sunshine Act, etc.)?
- What processes exist for handling customer complaints or product quality issues?

## Integration and Technology Ecosystem Questions

- What systems currently support customer engagement (CRM, data vendors, marketing automation)?
- What integrations are critical for seamless workflows?
- How do you manage foundational data across systems (HCP/HCO golden records)?
- What legacy systems need to be retired, integrated, or replaced?
- What are your requirements for mobile, cloud, and offline capabilities?
- How do you ensure data security and access controls across systems?
- What reporting and Business Intelligence (BI) tools are used for analytics?

## Plan Timeline & Implementation Scope

Think about major rollout milestones and start plotting a timeline. Try to schedule implementation activities when your team can work without distractions. Avoid things like a major product launch, annual conference, or extended travel.

The project’s timeline can expand or contract due to factors like:

- The scope of features and functionality your organization plans to implement.
- The level of feature customization needed.
- Online customer or partner portals.
- The effort required to extract, transform, and import your existing master and transactional data.
- Integration requirements with external data systems.
- The availability of subject matter experts, key stakeholders, and user acceptance testers.
- The experience of the project team with Salesforce technologies.
- The project’s budget allocation.