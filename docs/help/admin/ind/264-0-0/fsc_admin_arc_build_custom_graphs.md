---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ceac67640254003f34ee5af8a3b1a8ddbc0a228d5c0436acc7ab7f8874d2b7c
title: Create and View Custom ARC Relationship Graphs in Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_arc_build_custom_graphs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_build_custom_graphs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92b2d260ef99410d7e7c71d4ace3517c9a56432be2bc88fd5d12ae3f101bb1a2
description: Use this version of the Actionable Relationship Center (ARC) to build custom ARC Relationship Graphs with objects that are important to your users. Add the ARC Relationship Graph component to record pages to let your users view and interact with records. Customize card names, display fields, and object and record actions so your users can easily navigate and engage with records during customer interactions.
products:
  - Financial Services
release: "264"
---
# Create and View Custom ARC Relationship Graphs in Financial Services Cloud

Use this version of the Actionable Relationship Center (ARC) to build custom ARC Relationship Graphs with objects that are important to your users. Add the ARC Relationship Graph component to record pages to let your users view and interact with records. Customize card names, display fields, and object and record actions so your users can easily navigate and engage with records during customer interactions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Summer ’22 offers a new version of Actionable Relationship Center. For instructions on using this new version, you’re in the right place.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note To learn how to create a custom ARC relationship graph, find the steps in the [Extend Your Industries Cloud with Common Features](https://help.salesforce.com/s/articleView?id=ind.industries_common_features.htm&type=5&language=en_US) guide.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Before you start, make sure that the Financial Services Cloud package is installed, person accounts are configured, and contact-contact relationships are created between related person accounts. ARC needs these relationships to display household members and related contacts.

Create more than one relationship graph per object to show relevant customer information to your users. Add unique graphs to page layouts so users see customer relationship data based on their profile. For example, a Financial Advisor works with clients to help them achieve financial goals. They need an easy-to-understand view of their client’s household, such as who is the primary point of contact, family member relationships, financial summary at a glance, family assets, and ability to make updates for life events. Whereas Investment Bankers focus on helping companies conduct major business operations. They need to know who the key executives are, what the account structure and history looks like, the latest news in the company or industry, and view who is working on deals.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important Users must have at least read visibility to objects and fields referenced or displayed on a graph to view the corresponding cards and fields on the graph.

- **[Configure a Group Relationships Node](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_group_rel_node.htm&release=264.0.0&type=5)**  
    Configure node properties to show accounts that are contained within a parent account. For example, a parent company account can have a group relationship with one or more subsidiary accounts. The relationship (association type) is account-account relationship (group).
- **[Configure a Related Accounts Node](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_rel_accounts_node.htm&release=264.0.0&type=5)**  
    Lists accounts that have non-hierarchical associations to the selected account. For example, a business account can have a peer relationship to another business that is an important supplier. The relationship (association type) is account-account relationship (peer).
- **[Configure a Member Relationships Node](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_member_rel_node.htm&release=264.0.0&type=5)**  
    Lists accounts that are currently tied to a parent account. For example, a trust that holds assets for the household. The relationship (association type) is account-account relationship (member).
- **[Configure a Members Node in Actionable Relationship Center](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_members_node.htm&release=264.0.0&type=5)**  
    Lists person accounts that fulfill a specified role for the selected account. For example, a person account can have a member relationship to a household account. The relationship (association type) is account-contact relationship, where the contact is a Person Account record.
- **[Configure a Related Contacts Node](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_related_contacts_node.htm&release=264.0.0&type=5)**  
    Lists contacts that fulfill a specified role for the selected person account. The relationship (association type) is contact-contact relationship.
- **[Configure a Household Node](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_household_node.htm&release=264.0.0&type=5)**  
    Lists household accounts that are related to the selected person account, such as households or trusts that the person belongs to.
- **[Configure Visual Settings for ARC Graphs](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_configure_image_icon_settings.htm&release=264.0.0&type=5)**  
    Customize your ARC graphs by configuring display formats, such as compact or detailed views, and adjusting image and icon settings to help users clearly visualize nodes and relationships.
- **[Use Default Templates in ARC for Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_arc_admin_default_templates.htm&release=264.0.0&type=5)**  
    Use preconfigured ARC relationship graph templates to build relationship graphs.
- **[Einstein Relationship Insights on an ARC Graph](https://help.salesforce.com/s/articleView?id=ind.fsc_arc_admin_einstein_relationship_insights.htm&release=264.0.0&type=5)**  
    Show Account and Contact record web recommendations in ARC using the ARC Einstein Relationship Insights component. Get deeper relationship insights to build stronger customer relationships. View the recommendations as smart tags or a graph.