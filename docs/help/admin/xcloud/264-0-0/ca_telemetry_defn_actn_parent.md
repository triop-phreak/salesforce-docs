---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11f29aaaca1f4ca58c10ae5f70cdb22196583f14271a53cfcf56272d62ed3194
title: Manage Telemetry Action Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ca_telemetry_defn_actn_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_defn_actn_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f3a7bc0b794be6b4777189f63f47cb2f49027c8045120a3f60d37f94dc5fcfa
description: Telemetry action definitions help admins to configure actions based on a specific telemetry definition version. These records capture actions taken on a telemetry signal from a connected asset. These definitions use a Target Component Path to specify which part of the asset to act on, such as turning off an asset's engine to prevent overheating. Actions are carried out through a series of defined steps, each with specific attributes that determine whether the step retrieves information or executes a remote command.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Manage Telemetry Action Definitions

Telemetry action definitions help admins to configure actions based on a specific telemetry definition version. These records capture actions taken on a telemetry signal from a connected asset. These definitions use a Target Component Path to specify which part of the asset to act on, such as turning off an asset's engine to prevent overheating. Actions are carried out through a series of defined steps, each with specific attributes that determine whether the step retrieves information or executes a remote command.

- **[Create a Telemetry Action Definition](https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_defn_actn_create_version.htm&release=264.0.0&type=5)**  
    Store the actions to be taken on a connected asset in telemetry action definitions.
- **[Create Telemetry Action Definition Steps and Add Step Attributes](https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_defn_actn_steps_and_attributes.htm&release=264.0.0&type=5)**  
    Create telemetry action definition steps within groups to specify details of the action performed in telemetry action definition for different components. The maximum limit of steps across all groups is 20.