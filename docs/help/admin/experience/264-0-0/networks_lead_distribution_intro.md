---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b15ca1a1966ada701bb99821410d1b330061fff819fc75ab11a106aeb183b47
title: Configure Lead Distribution in Partner Central
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_lead_distribution_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_lead_distribution_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d097c6f7dcdb1bbccabd83799b6f838c9885f146b12d007c57a6bfa5833bddd4
description: Automatically pass on leads acquired from your web site, marketing campaigns, or referral programs using lead distribution. Partner Central lets you share a common pool of leads with your channel partners on a partner site using the lead inbox.
products:
  - Experiences
release: "264"
---
# Configure Lead Distribution in Partner Central

Automatically pass on leads acquired from your web site, marketing campaigns, or referral programs using lead distribution. Partner Central lets you share a common pool of leads with your channel partners on a partner site using the lead inbox.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

While companies can choose to configure lead distribution in multiple ways, one approach is to create a shared queue and list view of leads, and use assignment rules to automatically pass leads to partners in the lead inbox. Use Salesforce CRM capabilities such as lead page layouts, lead record types, and assignment rules to automate the process. Partner users can accept the leads they’re assigned from the lead inbox in the partner site.

Configure lead distribution for your partner site for:

- Automated routing of company-sourced leads to channel partners
- Criteria-based lead assignment
- Increased likelihood of lead conversion
- Automated handling of dead or dormant leads

Configuring lead distribution for your Partner Central site involves the following steps.

- **[Create a Lead Process for Lead Distribution](https://help.salesforce.com/s/articleView?id=experience.networks_lead_process.htm&release=264.0.0&type=5)**  
    A lead process allows you to define or customize status values or stages for leads.
- **[Create a Queue for Lead Distribution](https://help.salesforce.com/s/articleView?id=experience.networks_lead_distribution_queue_setup.htm&release=264.0.0&type=5)**  
    Create a shared queue of leads and add partners to the queue. A queue is a special type of list view that you can quickly share with multiple users, groups, and roles. In fact, creating a queue automatically creates a list view in your org. Queues and their corresponding list views both have visibility settings that allow you to share contents with partner users in your Experience Cloud site.
- **[Create Page Layouts for Lead Distribution](https://help.salesforce.com/s/articleView?id=experience.networks_lead_page_layouts_partners.htm&release=264.0.0&type=5)**  
    Use page layouts to control field visibility and behavior for different types of users and sales processes. There are likely fields on the deal registration that the company may not wish to expose to partners.
- **[Create Lead Record Types for Lead Distribution](https://help.salesforce.com/s/articleView?id=experience.networks_lead_recordtypes_partners.htm&release=264.0.0&type=5)**  
    Create a lead record to track sales leads that you pass to partner users. Record types help you differentiate between sales leads and registered deals, assign specific page layouts for different processes, and simplify reporting for each type of record.
- **[Create Assignment Rules for Lead Distribution](https://help.salesforce.com/s/articleView?id=experience.networks_lead_assignment_rules_partners.htm&release=264.0.0&type=5)**  
    Assignment rules allow you to automatically apply criteria to sort, queue, or act on leads. For example, use assignment rules to automatically assign leads to the lead inbox queue for Partner Central.
- **[Customize Partner Central for Lead Distribution](https://help.salesforce.com/s/articleView?id=experience.networks_leaddist_customize_communities.htm&release=264.0.0&type=5)**  
    Partner Central comes predesigned to support lead distribution. Verify that the Lead Inbox component works with your lead queue and list view and test the lead distribution process.