---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f4cbf29110d18b95a9e22adf7bfcb912bea908e0256c185554383b336085bc0
title: Configuration and Setup for CME - DRO
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configuration_initial_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configuration_initial_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efff8af17fa4a0a0cbb4e84a2d4766c882ee798b0b5f41420532780b873fb1b4
description: Dynamic Revenue Orchestrator (DRO) provides a centralized framework to design and streamline complex order fulfillment. By decomposing orders into manageable tasks, it enables real-time tracking and automated orchestration.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configuration and Setup for CME - DRO

Dynamic Revenue Orchestrator (DRO) provides a centralized framework to design and streamline complex order fulfillment. By decomposing orders into manageable tasks, it enables real-time tracking and automated orchestration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

Prerequisites

- During order fulfillment, DRO uses the permission associated ‌with the context definition. For more information, see [Create Custom Context Definitions for Order Orchestration.](https://help.salesforce.com/s/articleView?id=ind.dro_steps_to_create_a_custom_context_definition.htm&language=en_US)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note To use CME - DRO interoperability, ensure that the org uses the V2 Attribute Model and has migrated to permission set licenses. While Industries CPQ supports Date and DateTime multipicklist data types, these data types are not supported in DRO.

- **[Enable CME - DRO Interoperability](https://help.salesforce.com/s/articleView?id=ind.comms_enable_dro_in_an_org.htm&release=264.0.0&type=5)**  
    This configuration activates the Dynamic Revenue Orchestrator (DRO) and Inflight features for managing complex order fulfillment and mid-stream changes. It grants necessary user permissions for designing and applying workflows while enabling CME DRO Interop.
- **[Configure New ODIN Class for Order Routing](https://help.salesforce.com/s/articleView?id=ind.comms_configure_new_odin_class_for_order_routing.htm&release=264.0.0&type=5)**  
    After the CME org permissions and licenses are active, configure a new ODIN class in the DRO system to route the incoming requests.
- **[Set Up Order Routing Rules](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_order_routing_rules.htm&release=264.0.0&type=5)**  
    Admins can define routing logic to direct orders to either DRO or OM+. This implementation provides a phased migration. Rules are based on criteria such as product catalog, price list, or product family.