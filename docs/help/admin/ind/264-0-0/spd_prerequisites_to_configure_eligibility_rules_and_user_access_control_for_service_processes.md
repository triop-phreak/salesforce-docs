---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41097af459f7f1af545bfd3f3ea998b7b5965a2f6a600428cc158dfb96c32f3e
title: Prerequisites to Configure Eligibility Rules and User Access Control for Service Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/spd_prerequisites_to_configure_eligibility_rules_and_user_access_control_for_service_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.spd_prerequisites_to_configure_eligibility_rules_and_user_access_control_for_service_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 677ea4c73ed5b5ffbb5a10c512587c86ad529dee6ae6594a996a331fd14eeca0
description: To configure eligibility rules and access control for your service processes, you must first make the service processes available as service process products. You can list service processes as products by syncing the service process definitions in Service Process Studio with Product Catalog Management.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Prerequisites to Configure Eligibility Rules and User Access Control for Service Processes

To configure eligibility rules and access control for your service processes, you must first make the service processes available as service process products. You can list service processes as products by syncing the service process definitions in Service Process Studio with Product Catalog Management.

## Required Permissions

To set up Service Process Studio integration with Product Catalog Management, assign these permissions to your users:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Service Process Studio</td><td class="slds-cell-wrap" style="vertical-align:top;">Industry Service Excellence and required object permissions. See <a href="https://help.salesforce.com/s/articleView?id=ind.spd_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Service Process Studio and learn how to assign them.">Service Process Studio Permissions</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Action Launcher</td><td class="slds-cell-wrap" style="vertical-align:top;">Industry Service Excellence</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Product Catalog Management</td><td class="slds-cell-wrap" style="vertical-align:top;">Product Catalog Management Designer</td></tr></tbody></table>

## Considerations

Before you sync service process definitions, review these considerations.

- To sync service process definitions with Product Catalog Management, create a record type of ServiceProcess for the Product2 object and enable the New Service Process Definition Sync setting in Setup.
    
    After you create the record type and enable the setting, any service process definition created in Service Process Studio is automatically listed as a service process product in Product Catalog Management.
- If there were any existing service process definitions before you enabled the New Service Process Definition Sync setting, then to list those service process definitions as service process products in Product Catalog Management, turn on the Existing Service Processes Definition Sync setting.
    
    After you enable this setting, the service process definitions that were created before the New Service Process Definition Sync setting was enabled are synced with Product Catalog Management.
- You can turn on the Existing Service Processes Definition Sync setting only if the New Service Process Definition Sync setting is enabled.
- To stop the syncing of service process definitions to Product Catalog Management, turn off the New Service Process Definition Sync setting. After you turn off this setting, service processes don’t sync with Product Catalog Management.
- If you create a service process definition in Service Process Studio with the New Service Process Definition Sync setting disabled but with the Existing Service Processes Definition Sync enabled, then the Existing Service Processes Definition setting is automatically turned off. To list this service process as a service process product in Product Catalog Management, turn on both the New Service Process Definition Sync and Existing Service Processes Definitions Sync settings.