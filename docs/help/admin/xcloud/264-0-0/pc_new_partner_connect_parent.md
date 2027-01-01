---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c31788119ee2445eee6a45b9329143bfdcb90f130a218f7dcba475d5969d278
title: Partner Connect (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_new_partner_connect_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_new_partner_connect_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cc7d50179568160b709da3b69b7308b8db061ddcf12737b32663995844942c4
description: Partner Connect lets vendors and partners work on account, opportunity, lead, contact, and case together, providing visibility on shared business across Salesforce orgs. Partner users log in to a vendor’s Experience Cloud partner site to export records from approved objects to the partner's Salesforce org. Exported records remain connected across orgs, giving users from both companies a read-only glimpse of how records progress independently for each company.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Partner Connect (Beta)

Partner Connect lets vendors and partners work on account, opportunity, lead, contact, and case together, providing visibility on shared business across Salesforce orgs. Partner users log in to a vendor’s Experience Cloud partner site to export records from approved objects to the partner's Salesforce org. Exported records remain connected across orgs, giving users from both companies a read-only glimpse of how records progress independently for each company.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/images/icon_note.png)

Note Partner Connect is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong> Editions in Agentforce for Sales with Partner Ecosystem Management - Members, Partner Ecosystem Management - Login and <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;type=5&amp;language=en_US" target="_blank">PRM add-on license</a>. Partners aren’t required to purchase any licenses to use Partner Connect.</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/images/icon_tip.png)

Tip Check out this feature in Salesforce Go! Explore more content and discover related features. See [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

- **[How Partner Connect Helps Vendors and Partners Integrate Shared Business](https://help.salesforce.com/s/articleView?id=xcloud.pc_prm_integrate_shared_business.htm&release=264.0.0&type=5)**  
    Vendors and partners already work together to sell complementary products and services. Why not incorporate technology that makes collaboration easier? Partner Connect lets vendors and partners automate object management between their Salesforce orgs to save time, collaborate transparently, and increase revenue.
- **[How Partner Connect Exports, Imports, and Integrates Records Across Orgs](https://help.salesforce.com/s/articleView?id=xcloud.pc_prm_export_import_integrate_records.htm&release=264.0.0&type=5)**  
    Learn about how Partner Connect lets vendors and partners work on shared records independently while still providing cross-org visibility into how each record is progressing.
- **[Partner Connect Security and Design](https://help.salesforce.com/s/articleView?id=xcloud.pc_prm_partner_connect_security_design.htm&release=264.0.0&type=5)**  
    The MuleSoft framework lets Partner Connect use APIs and security protocols to connect vendor and partner Salesforce orgs securely. As vendor and partner admins complete Partner Connect setup, Partner Connect deploys a dedicated app to each org. Each app uses OAuth 2.0 client credentials to integrate the two orgs securely. After Partner Connect establishes a secure connection, partners can export approved records from the vendor’s Experience Cloud site to their partner org. Vendors and partners both track progress in the other org through a read-only child record that Partner Connect creates automatically.
- **[Partner Connect Roles and Responsibilities](https://help.salesforce.com/s/articleView?id=xcloud.pc_prm_roles_responsibilities.htm&release=264.0.0&type=5)**  
    After a vendor company selects a partner company with whom they want to integrate records, companies must designate a vendor admin and partner admin. Admins must have the bandwidth to collaborate on Partner Connect planning, setup, and maintenance. If record export, import, or update issues occur, an IT professional at the partner company can also offer support.
- **[Partner Connect Limits and Limitations](https://help.salesforce.com/s/articleView?id=xcloud.pc_prm_limits_limitations.htm&release=264.0.0&type=5)**  
    Review limits and limitations for Partner Connect.
- **[Partner Connect Considerations](https://help.salesforce.com/s/articleView?id=xcloud.pc_prm_considerations.htm&release=264.0.0&type=5)**  
    Review considerations about Partner Connect support and setup.
- **[Partner Connect Setup Prerequisites](https://help.salesforce.com/s/articleView?id=xcloud.pc_prm_setup_prereq_parent.htm&release=264.0.0&type=5)**  
    Vendors and partners must work together to complete several prerequisites before beginning Partner Connect setup in Salesforce.
- **[Setting Up Partner Connect](https://help.salesforce.com/s/articleView?id=xcloud.pc_setting_up_partner_connect_parent.htm&release=264.0.0&type=5)**  
    After the vendor and partner agree on a plan to sync records between orgs, the admins can start the setup. The partner admin must complete Partner Connect setup in their org first, then the vendor admin completes setup in the vendor org.