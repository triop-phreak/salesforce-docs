---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a776ddb496fdb7671f2243b4fbe1d93670439bca8d1f8c7d96d4513f9c8b7016
title: Configure the Group Builder Edit Window (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_customize_group_builder_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_customize_group_builder_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b88ca7b4fa87b5de000e9a4814edfb47b385db74af9f67175dbc6ca37dd72e30
description: In the Group Builder Edit window, view, create, and update the records that are part of a household group.
products:
  - Financial Services
release: "264"
---
# Configure the Group Builder Edit Window (Managed Package)

In the Group Builder Edit window, view, create, and update the records that are part of a household group.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

To show the Group Builder Edit window, click the Edit button on the Group Members (Configurable) - Financial Services Cloud component, Group Members - Financial Services Cloud component, Relationship Group List - Financial Services Cloud component, or the Relationship Map - Financial Services Cloud component.

Configure the window to show up to four sections:

Who are the members of this group?

Shows the members that are part of the group.

Account Contact Relationship object.

This section is always shown in the window.

How is this group related to other groups?

Shows other groups that are related to this group.

Account-Account Relationship object.

Do the members have relationship with other accounts?

Shows the relationships of the contacts of this group with other accounts.

Account Contact Relationship object.

Do the members have relationships with other people?

Shows the relationships of the contacts of the group with other contacts.

Contact-Contact Relationship object.

To let your users manage different relationships in a household group, show or hide sections in the window. Create field sets to show fields that are the most relevant to your users.

![Group Builder Edit window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/groups_and_households_managed_package/fsc_household_group_builder_edit.PNG)

- **[Update the Feature Flag Setting Page Layout (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_update_feature_flag_setting.htm&release=264.0.0&type=5)**  
    Financial Services Cloud offers advanced features to improve performance and workflow. You’ll find these features grouped under Feature Flag Setting in the Custom Metadata Types page. Use these settings to customize your org for your business needs. Add the Active checkbox to the Feature Flag Setting page layout.
- **[Enable Management of Member Relationships with Other Accounts (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_enable_custom_metadata_account_contact.htm&release=264.0.0&type=5)**  
    Use the Enable Relationships with other Accounts custom metadata types to enable expanded relationship group hierarchies and relationship cyclic validation. Select the Active checkbox to show the Do the members have relationships with other accounts? section of the Group Builder Edit window.
- **[Enable Management of the Member’s Relationships with Other People (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_fsc_enable_custom_metadata_contact_contact.htm&release=264.0.0&type=5)**  
    Use the Enable Relationships with Other People custom metadata types to enable expanded relationship group hierarchies and relationship cyclic validation. Select the Active checkbox to show the Do the members have relationships with other people? section of the Group Builder Edit window.
- **[Create Field Sets for the Group Builder Edit Window (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_create_field_sets_group_builder_edit.htm&release=264.0.0&type=5)**  
    Configure the fields that show in the Group Builder Edit window.
- **[Update the Field Sets in the Group Builder Edit Window (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_update_field_sets_group_builder_edit.htm&release=264.0.0&type=5)**  
    Customize the field set that show in the Group Builder Edit window.
- **[Add the Edit Group Record Action to an Account Node in ARC (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_group_builder_edit_arc_graph.htm&release=264.0.0&type=5)**  
    Customize the ARC Relationship Graph Component with a record action to open the Group Builder Edit window on Account nodes.