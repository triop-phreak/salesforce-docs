---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d6fea28322b3cf04d3da97221e6ccbc4ae386618c105bdfd6e6f64a5342a343
title: Add a Component to cpqCartTab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_add_a_component_to_cpqcarttab.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_add_a_component_to_cpqcarttab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b81bb3ffd5678706ed078d16408e4771fef15dce1e16c49efc247b47d91e8af8
description: Learn how to add a custom component to the cpqCartTab in Salesforce CPQ using the additionalCustomJson parameter.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Add a Component to cpqCartTab

Learn how to add a custom component to the cpqCartTab in Salesforce CPQ using the additionalCustomJson parameter.

1. In Setup, open the Object Manager.
2. In the Quick Find box, enter order, and then select **Order**.
3. Click **Lightning Record Pages** and then select **Order Record Page**.
4. Click **Edit**.
5. Navigate to the **Cart** tab and select the **cpqCartTab** component.
6. Configure the `additionalCustomJson` parameter.
    
    Add the necessary JSON code to define custom fields, actions, or other configurations.
    
    ![Adding a component to cpqcarttab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/comms_apply_customization_2.png)
7. Save and activate the changes.
    
    The `cpqCartTab` will display the added component based on the JSON configuration.