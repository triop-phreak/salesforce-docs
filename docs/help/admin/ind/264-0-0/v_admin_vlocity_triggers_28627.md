---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1803a4592aad5663186c4e837258f9b07b995f07c0214c34c1bcbc229bfaa1eb
title: Vlocity Triggers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_vlocity_triggers_28627.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_vlocity_triggers_28627.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fab424e41208f043e607fdb7d673dbb71a83298484a984e78e64958ecdadb0b6
description: A trigger is Apex code that runs before or after a specific data manipulation language (DML) event occurs, such as before the insertion or after the deletion of records in a database. Triggers are stored as metadata in Salesforce.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Vlocity Triggers

A trigger is Apex code that runs before or after a specific data manipulation language (DML) event occurs, such as before the insertion or after the deletion of records in a database. Triggers are stored as metadata in Salesforce.

By modifying Salesforce custom settings, you can enable and disable all or selected Vlocity Apex triggers as required by your implementation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

For a list of all triggers in your organization, go to Salesforce Setup > Apex Triggers. For more information on trigger events, see Interface and Implementation WorkflowsInterface and Implementation Workflows.

- **[Enable and Disable All Vlocity Apex Triggers](https://help.salesforce.com/s/articleView?id=ind.v_admin_enable_and_disable_all_vlocity_apex_triggers_28637.htm&release=264.0.0&type=5)**  
    You can enable or disable all Vlocity triggers in Custom Settings > Trigger Setup.
- **[Enable and Disable Selected Vlocity Triggers](https://help.salesforce.com/s/articleView?id=ind.v_admin_enable_and_disable_selected_vlocity_triggers_28679.htm&release=264.0.0&type=5)**  
    You can disable all or selected Vlocity triggers through Salesforce Custom Settings. For example, to use the standard Salesforce Opportunity Product features, you must disable the Vlocity Opportunity Product trigger. To do this, ensure all Telco triggers are enabled, then create a record for each trigger that you want to disable.
- **[Telco Triggers](https://help.salesforce.com/s/articleView?id=ind.v_admin_telco_triggers_28730.htm&release=264.0.0&type=5)**  
    ​Salesforce Industries Communications, Media, and Energy provides a set of Telco triggers.