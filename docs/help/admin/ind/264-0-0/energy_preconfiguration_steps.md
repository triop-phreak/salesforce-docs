---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb73fc33cd9dea7aa152c9e2f142470be8f46dc7a584c64e50c6ef9d21a48e10
title: Preconfiguration Steps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_preconfiguration_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_preconfiguration_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d6e5491ea6302a32ac0c70229ad15d70b5d94e43f9148c3376073eafa7327bd
description: Perform preliminary setup tasks to ensure that catalog categories and attribute bindings are correctly mapped for the Tariff Comparison flow.
products:
  - Energy and Utilities
release: "264"
---
# Preconfiguration Steps

Perform preliminary setup tasks to ensure that catalog categories and attribute bindings are correctly mapped for the Tariff Comparison flow.

- **[Configure Category Icons](https://help.salesforce.com/s/articleView?id=ind.energy_configure_category_icons.htm&release=264.0.0&type=5)**  
    Map-specific icons to your product catalog categories to provide a visual representation of services like electricity and gas.
- **[Update Attribute Binding for Customer Community Users](https://help.salesforce.com/s/articleView?id=ind.energy_update_attribute_binding_for_customer_community_users.htm&release=264.0.0&type=5)**  
    Establish the relationship between entity fields and product attributes to ensure accurate data mapping during the comparison process.
- **[Clone and Activate Tariff Comparison Flow (Package State: Managed-Installed)](https://help.salesforce.com/s/articleView?id=ind.energy_clone_and_activate_tariff_comparison_flow.htm&release=264.0.0&type=5)**  
    Create a local version of the managed package flow to enable the main Tariff Comparison logic in your org.
- **[Activate the Energy Service Flow](https://help.salesforce.com/s/articleView?id=ind.energy_activate_the_energy_service_flows_for_experience_cloud_site.htm&release=264.0.0&type=5)**  
    Automate your energy services by cloning and activating the installed template flow. Make sure that your default workflow user is set to an administrator before you clone the flow.