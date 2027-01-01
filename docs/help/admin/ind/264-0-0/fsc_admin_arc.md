---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c328977fdae5140d439eb580b9e4f0689c868ad596cd4a533c14aa2d6536c9a
title: View Preconfigured ARC Relationship Graphs for Financial Services Cloud (Original ARC)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_arc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d0a40afe340d48fc8a808cfc4aa291d17361b6a0409c6d8dbeaac0549440abd
description: Financial Services Cloud users can use this version of the Actionable Relationship Center (ARC) to view preconfigured relationship graphs. Add the ARC Financial Services Cloud component to record pages to let your users see both Financial Services Cloud relationships and related list relationships in one view on Account records.
products:
  - Financial Services
release: "264"
---
# View Preconfigured ARC Relationship Graphs for Financial Services Cloud (Original ARC)

Financial Services Cloud users can use this version of the Actionable Relationship Center (ARC) to view preconfigured relationship graphs. Add the ARC Financial Services Cloud component to record pages to let your users see both Financial Services Cloud relationships and related list relationships in one view on Account records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Summer ’22 offers a new version of Actionable Relationship Center. For instructions on using this new version, see [Create and View Custom ARC Relationship Graphs](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_build_custom_graphs.htm&release=264.0.0&type=5 "Use this version of the Actionable Relationship Center (ARC) to build custom ARC Relationship Graphs with objects that are important to your users. Add the ARC Relationship Graph component to record pages to let your users view and interact with records. Customize card names, display fields, and object and record actions so your users can easily navigate and engage with records during customer interactions.").

Use the view-only version of ARC with the Financial Services Cloud Relationship Map. For a more customizable experience, check out Create and View Custom ARC Relationship Graphs where you can build custom graphs to show client relationships that are most important to your users.

To view the Financial Services Cloud relationship cards on an ARC graph, you must install the Financial Services Cloud Managed Package.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note ARC is supported for orgs that have implemented the Person account Model. ARC isn’t supported for orgs that use the Individual Model. ARC requires that the Association Type field of the Account-Account Relationship object has active picklist values with the following API Names: Group, Member, and Peer.

![A view of a person account in the Actionable Relationship Center.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-product/images/feature_arc/fsc_arc.png)

- **[Verify Read Access to Fields](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_verify_read_access.htm&release=264.0.0&type=5)**  
    To view an ARC graph, users must have read access to the fields on the Contact, Account, Reciprocal Role, Account-Contact Relationship, Account-Account Relationship, and Contact-Contact Relationship objects.
- **[Add ARC - Financial Services Cloud Component to Page Layouts](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_update_page_layouts.htm&release=264.0.0&type=5)**  
    Add the component for Actionable Relationship Center to page layouts where your users need it.
- **[Explore Relationship Groups with ARC](https://help.salesforce.com/s/articleView?id=ind.fsc_arc_relationship_groups.htm&release=264.0.0&type=5)**  
    Actionable Relationship Center (ARC) displays different kinds of account and contact relationships in one convenient interface.
- **[View and Manage Related Lists with ARC](https://help.salesforce.com/s/articleView?id=ind.fsc_arc_related_lists.htm&release=264.0.0&type=5)**  
    Help users manage related records in Actionable Relationship Center (ARC) by configuring the related lists that they see.
- **[Create and Edit Account Relationships with ARC](https://help.salesforce.com/s/articleView?id=ind.fsc_arc_edit_relationships.htm&release=264.0.0&type=5)**  
    The Actionable Relationship Center (ARC) interface lets you create, edit, and remove account-account and account-contact relationships.
- **[Considerations and Limitations for Actionable Relationship Center (Original ARC)](https://help.salesforce.com/s/articleView?id=ind.fsc_arc_considerations.htm&release=264.0.0&type=5)**  
    Here are some things to keep in mind when you implement Actionable Relationship Center (ARC).
- **[Act on Financial Client Relationships with the Actionable Relationship Center](https://help.salesforce.com/s/articleView?id=ind.fsc_arc.htm&release=264.0.0&type=5)**  
    Financial services industry success is built on developing and maintaining deep and trusted client relationships. The Actionable Relationship Center (ARC) gives you a one-stop visualization of your relevant client relationships so you can act on new information.

#### See Also

- [_Salesforce Help_ : How Is a Person Modeled](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_person_overview.htm&type=5&language=en_US)
- [_Salesforce Help_ : Create Expanded Account Relationships in Group Builder (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_create_expanded_aar.htm&type=5&language=en_US)