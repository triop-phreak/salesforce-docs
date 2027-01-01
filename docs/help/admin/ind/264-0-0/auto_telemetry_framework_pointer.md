---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8de11474f286a727dc8f39a0de0d1ee108916f99f19e544694a7bcda5a6b36c
title: Telemetry Framework for Connected Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_telemetry_framework_pointer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_telemetry_framework_pointer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb46b5cab5c064d943fee71af1de7a1eed8698b5731f6e62c859accedc75c608
description: Learn about the Telemetry Definition and Action Management framework that structures IoT sensor and actuator data for connected assets. Telemetry is a cross-cloud framework that works with vehicles in Automotive Cloud, equipment in other Industry Clouds, and any IoT-connected asset. For framework documentation including concepts, workflows, creating definitions, uploading JSON structures, and creating action definitions, see Connected Assets documentation.
products:
  - Automotive
release: "264"
---
# Telemetry Framework for Connected Assets

Learn about the Telemetry Definition and Action Management framework that structures IoT sensor and actuator data for connected assets. Telemetry is a cross-cloud framework that works with vehicles in Automotive Cloud, equipment in other Industry Clouds, and any IoT-connected asset. For framework documentation including concepts, workflows, creating definitions, uploading JSON structures, and creating action definitions, see Connected Assets documentation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Telemetry Definition and Action Management is a cross-cloud framework available across all Industry Clouds with connected asset capabilities. The framework helps you structure sensor and actuator data from IoT-connected assets and execute remote commands.

For framework documentation, including concepts, workflows, creating definitions, uploading JSON structures, and creating action definitions, see the Connected Assets documentation.

For vehicle-specific telemetry implementations in Automotive Cloud, see these topics.

- [Manage Vehicle Sensors and Actuators with Telemetry Definitions](https://help.salesforce.com/s/articleView?id=ind.auto_telemetry_defn_actn_mgmt_parent.htm&release=264.0.0&type=5 "Structure vehicle sensor and actuator data using telemetry definitions based on the Vehicle Signal Specification (VSS) standard. Configure telemetry action definitions to remotely control vehicle actuators like door locks, HVAC systems, and ignition. Telemetry definitions map vehicle signals (fuel level, engine temperature, tire pressure) to Salesforce fields, while telemetry action definitions execute remote commands on vehicle systems. Generate service processes automatically to give agents one-click access to remote vehicle controls."). Structure vehicle sensor data using the Vehicle Signal Specification (VSS) standard.
- [Execute Remote Vehicle Commands with Telemetry Action Definitions](https://help.salesforce.com/s/articleView?id=ind.auto_telemetry_defn_actn_mgmt_telemetry_actn_defn_parent.htm&release=264.0.0&type=5 "Configure telemetry action definitions to remotely control vehicle actuators like door locks, HVAC systems, and ignition from Salesforce. Each telemetry action definition specifies which vehicle component to act on (Target Component Path), the steps to execute, and whether the action retrieves information or sends a remote command to the vehicle. For example, create a door unlock action that checks current lock status, sends unlock command to rear driver door, and confirms the action succeeded."). Configure remote commands for vehicle actuators such as door locks, HVAC, and ignition.