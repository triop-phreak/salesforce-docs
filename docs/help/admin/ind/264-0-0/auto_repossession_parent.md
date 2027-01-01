---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8b28a14ab6fbc614769b832959abffbd5d072640df5d7a96baca539df08277b
title: Repossession Management in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6384a56b7fb1461d90969aa3f9888c3c334d523b46a6505a020fa7c54f685e5e
description: Manage the full vehicle repossession lifecycle in Automotive Cloud, from monitoring delinquency through recovery-agency assignment, in one guided, compliant experience.
products:
  - Automotive
release: "264"
---
# Repossession Management in Automotive Cloud

Manage the full vehicle repossession lifecycle in Automotive Cloud, from monitoring delinquency through recovery-agency assignment, in one guided, compliant experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Captive finance teams—the in-house lending arms that automakers and dealers use to finance vehicles—often run repossessions manually across spreadsheets, phone calls, and separate vendor systems. That patchwork creates compliance risk, delays, and missed recovery opportunities. Repossession Management replaces it with a structured process on a purpose-built data model, so collections and recovery teams work faster and stay compliant.

The Repossession Management data model is part of Automotive Cloud. The guided experience centers on delinquent vehicle accounts, and it also supports non-delinquency repossessions such as lease-end, accident, and impound cases. A Repossession record moves through three phases: Pre-Repossession, manager review and approval, and Active Repossession.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note Repossession Management isn't part of Collections and Recovery. To use the built-in guided experience—Collection Plans, the Collections Overview tab, promise-to-pay, and payment plans on the Repossession record—your org also needs the Collections and Recovery capability, with its org preferences and permission sets enabled. See [Collections and Recovery in Salesforce](https://help.salesforce.com/s/articleView?id=ind.collections.htm&type=5&language=en_US).

## What you can do with Repossession Management

Repossession Management guides specialists through three phases:

- [Prepare Pre-Repossession Records in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_prepare_parent.htm&type=5&language=en_US)—gather notices, appraisals, titles, costs, and assessments, and ready the case for review.
- [Review and Approve Repossession Requests in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_review_approve_parent.htm&type=5&language=en_US)—a reviewer evaluates the assessments and decides whether the case proceeds.
- [Manage Active Repossession and Recovery Agencies in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_active_parent.htm&type=5&language=en_US)—assign third-party recovery agencies and track recovery.

## Learn the essentials

- [Explore Repossession Management Features](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_explore.htm&type=5&language=en_US)
- [How Repossession Records Work Together in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_records_work_together.htm&type=5&language=en_US)
- [Repossession Management Essentials](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_essentials.htm&type=5&language=en_US)
- [How Repossession Management Works in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_how_it_works.htm&type=5&language=en_US)

## Set up the feature

Before specialists work Repossession records, turn on the feature, assign permissions, and configure the notice rules, milestones, and record pages they use. See [Set Up Repossession Management](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_setup_parent.htm&type=5&language=en_US).

- **[Explore Repossession Management Features](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_explore.htm&release=264.0.0&type=5)**  
    Discover the Repossession Management features that guide specialists from delinquency monitoring through recovery-agency assignment.
- **[How Repossession Records Work Together in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_records_work_together.htm&release=264.0.0&type=5)**  
    Understand how Repossession and Repossession Item records relate to each other and to the collections, finance, and vehicle records already in Automotive Cloud.
- **[Repossession Management Essentials](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_essentials.htm&release=264.0.0&type=5)**  
    Look up the objects and terms used in Repossession Management.
- **[How Repossession Management Works in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_how_it_works.htm&release=264.0.0&type=5)**  
    Follow a repossession record through three stages, from pre-repossession preparation to active recovery.
- **[Set Up Repossession Management](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_setup_parent.htm&release=264.0.0&type=5)**  
    Complete these setup tasks in order before specialists work Repossession records. Turn on the feature, assign permission sets, and configure the decision table, milestones, and record pages.
- **[Prepare Pre-Repossession Records in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_prepare_parent.htm&release=264.0.0&type=5)**  
    Gather the compliance notices, appraisal, collateral and title, cost, and assessment details that a specialist needs to decide whether to pursue recovery and ready a case for manager review.
- **[Review and Approve Repossession Requests in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_review_approve_parent.htm&release=264.0.0&type=5)**  
    A manager evaluates the completed assessment responses and decides whether a case can proceed. Rejected responses return to the specialist for rework; accepted ones move to active recovery.
- **[Manage Active Repossession and Recovery Agencies in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_active_parent.htm&release=264.0.0&type=5)**  
    Once a case is approved, a specialist assigns one or more third-party vendors to each vehicle item and tracks progress as vehicles are brought in. This release covers vendor assignment and tracking.