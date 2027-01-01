---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 215abae16cc350eb6ae78e73c7c0235419359ff708d121a5646caf3f73bae516
title: Set Up Group Member (Configurable) Component (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_member_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_member_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a25d1d4ecf4de1a6481da76d92b22f0d603cee7889e7bba0cb930ab3391fb366
description: The Group Member (Configurable) component displays relationship group members, associated information, and task subtypes in a compact grid. Customize the group member details to display by creating a field set and associating it with the component.
products:
  - Financial Services
release: "264"
---
# Set Up Group Member (Configurable) Component (Managed Package)

The Group Member (Configurable) component displays relationship group members, associated information, and task subtypes in a compact grid. Customize the group member details to display by creating a field set and associating it with the component.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

- **[Create a Field Set for Group Member (Configurable) Component (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_member_details_field_sets.htm&release=264.0.0&type=5)**  
    Create a custom field set that includes information about group members to display in the Group Member (Configurable) component on the Relationships tab of an individual’s profile. The fields in the field set are displayed only for group members that are person accounts. The fields aren't displayed for business accounts.
- **[Customize the Group Members (Configurable) Component (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_member_details.htm&release=264.0.0&type=5)**  
    To show member data that is configured for your business, replace the Group Members Lightning component on a custom client record page with the Group Members (Configurable) component. Customize the fields to display by associating a custom field set with the component. Also configure whether group activities rollups are displayed on the component.
- **[Update the Edit Button on the Group Members and Details Component (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_update_edit_button_group_details_component.htm&release=264.0.0&type=5)**  
    Give users access to your custom household management business process by creating a custom action that replaces the default edit button on the Group Members and Details component with a link to your business process. During configuration, you can also prevent inadvertent navigation to the default business process by hiding the record actions menu in group member cards.