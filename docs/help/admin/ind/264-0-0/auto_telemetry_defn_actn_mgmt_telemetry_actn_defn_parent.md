---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0db58b60c79d2120450b095705d3637cb459a0588bbe965c53746ce8c1daa0b6
title: Execute Remote Vehicle Commands with Telemetry Action Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_telemetry_defn_actn_mgmt_telemetry_actn_defn_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_telemetry_defn_actn_mgmt_telemetry_actn_defn_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dff5fa11d255843e928478a563ebdc964cf868be731e21efffaa7d9c1836b428
description: Configure telemetry action definitions to remotely control vehicle actuators like door locks, HVAC systems, and ignition from Salesforce. Each telemetry action definition specifies which vehicle component to act on (Target Component Path), the steps to execute, and whether the action retrieves information or sends a remote command to the vehicle. For example, create a door unlock action that checks current lock status, sends unlock command to rear driver door, and confirms the action succeeded.
products:
  - Automotive
release: "264"
---
# Execute Remote Vehicle Commands with Telemetry Action Definitions

Configure telemetry action definitions to remotely control vehicle actuators like door locks, HVAC systems, and ignition from Salesforce. Each telemetry action definition specifies which vehicle component to act on (Target Component Path), the steps to execute, and whether the action retrieves information or sends a remote command to the vehicle. For example, create a door unlock action that checks current lock status, sends unlock command to rear driver door, and confirms the action succeeded.