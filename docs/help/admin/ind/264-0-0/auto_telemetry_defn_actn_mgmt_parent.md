---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95721a4b4b3592551592d9dcafe53dd44f8a6c40f809d144132c0d69b44dd77f
title: Manage Vehicle Sensors and Actuators with Telemetry Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_telemetry_defn_actn_mgmt_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_telemetry_defn_actn_mgmt_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fcf8bdfd65e4ca4426ae41a393a2c5f1a3ef128014a9001facda1d23a0cf233
description: Structure vehicle sensor and actuator data using telemetry definitions based on the Vehicle Signal Specification (VSS) standard. Configure telemetry action definitions to remotely control vehicle actuators like door locks, HVAC systems, and ignition. Telemetry definitions map vehicle signals (fuel level, engine temperature, tire pressure) to Salesforce fields, while telemetry action definitions execute remote commands on vehicle systems. Generate service processes automatically to give agents one-click access to remote vehicle controls.
products:
  - Automotive
release: "264"
---
# Manage Vehicle Sensors and Actuators with Telemetry Definitions

Structure vehicle sensor and actuator data using telemetry definitions based on the Vehicle Signal Specification (VSS) standard. Configure telemetry action definitions to remotely control vehicle actuators like door locks, HVAC systems, and ignition. Telemetry definitions map vehicle signals (fuel level, engine temperature, tire pressure) to Salesforce fields, while telemetry action definitions execute remote commands on vehicle systems. Generate service processes automatically to give agents one-click access to remote vehicle controls.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- **[Telemetry Framework for Connected Assets](https://help.salesforce.com/s/articleView?id=ind.auto_telemetry_framework_pointer.htm&release=264.0.0&type=5)**  
    Learn about the Telemetry Definition and Action Management framework that structures IoT sensor and actuator data for connected assets. Telemetry is a cross-cloud framework that works with vehicles in Automotive Cloud, equipment in other Industry Clouds, and any IoT-connected asset. For framework documentation including concepts, workflows, creating definitions, uploading JSON structures, and creating action definitions, see Connected Assets documentation.
- **[Structure Vehicle Sensor and Actuator Data with Telemetry Definitions](https://help.salesforce.com/s/articleView?id=ind.auto_telemetry_defn_actn_mgmt_telemetry_defns_parent.htm&release=264.0.0&type=5)**  
    Create telemetry definitions to map a vehicle model's sensors (fuel level, tire pressure, engine temp) and actuators (door locks, HVAC, ignition) to Salesforce. Use these definitions to execute remote vehicle commands and process real-time vehicle data in Automotive Cloud. Each telemetry definition captures the hierarchical structure of a specific vehicle model's sensors and actuators, enabling standardized remote operations across your fleet.
- **[Execute Remote Vehicle Commands with Telemetry Action Definitions](https://help.salesforce.com/s/articleView?id=ind.auto_telemetry_defn_actn_mgmt_telemetry_actn_defn_parent.htm&release=264.0.0&type=5)**  
    Configure telemetry action definitions to remotely control vehicle actuators like door locks, HVAC systems, and ignition from Salesforce. Each telemetry action definition specifies which vehicle component to act on (Target Component Path), the steps to execute, and whether the action retrieves information or sends a remote command to the vehicle. For example, create a door unlock action that checks current lock status, sends unlock command to rear driver door, and confirms the action succeeded.
- **[Service Process Generation for Telemetry Action Definitions](https://help.salesforce.com/s/articleView?id=ind.auto_telemetry_defn_actn_mgmt_svc_proc_generation.htm&release=264.0.0&type=5)**  
    Generate a service process from a telemetry action definition record. Review the changes to be made for the Omniscript-based intake form, update the predefined integration definition and activate the generated service process. Create a catalog and category on Unified Catalog for the service process to launch it from the Action Launcher.