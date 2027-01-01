---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee4199b9428cafb4224c27618951b91d3e326e700420965bcf7f8c8e20bef2b4
title: Telemetry Definition and Action Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ca_telemetry_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efe9d7d8890c21f3d3999f1b1188c768c3bdafac71367a3ffbe6562212d165f1
description: Use telemetry definitions to manage the data from connected assets. These definitions create a logical structure for an asset's sensors and actuators. Enable seamless communication for a connected asset to send data from its sensors and receive commands for its actuators. Configure telemetry action definitions to perform remote operations. Automate service process generation for an efficient customer experience.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Telemetry Definition and Action Management

Use telemetry definitions to manage the data from connected assets. These definitions create a logical structure for an asset's sensors and actuators. Enable seamless communication for a connected asset to send data from its sensors and receive commands for its actuators. Configure telemetry action definitions to perform remote operations. Automate service process generation for an efficient customer experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.ca_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Connected Assets features.">View edition availability</a>.</td></tr></tbody></table>

- **[Learn About Telemetry Definition and Action Management](https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_defn_mgmt_concept.htm&release=264.0.0&type=5)**  
    Use the capabilities of Telemetry Definition and Action Management to achieve various business outcomes.
- **[Workflow for Telemetry Definition and Action Management](https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_defn_actn_mgmt_workflow.htm&release=264.0.0&type=5)**  
    Admins can configure telemetry definitions, telemetry action definitions, steps, and attributes, and generate service processes to launch remote actions for a connected asset. After the service process is generated and set up in Unified Catalog, customer support reps can launch them from the Action Launcher from a record page.
- **[Permissions and Features for Telemetry Definition and Action Management](https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_defn_actn_mgmt_perms.htm&release=264.0.0&type=5)**  
    Review the features that you must enable and the permissions you must assign to use Telemetry Definition and Action Management.
- **[Manage Telemetry Definitions](https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_defn_parent.htm&release=264.0.0&type=5)**  
    Admins can use telemetry definitions to create a logical structure of an asset's sensors and actuators. Create and activate telemetry definition records to define telemetry action definitions for executing remote commands.
- **[Manage Telemetry Action Definitions](https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_defn_actn_parent.htm&release=264.0.0&type=5)**  
    Telemetry action definitions help admins to configure actions based on a specific telemetry definition version. These records capture actions taken on a telemetry signal from a connected asset. These definitions use a Target Component Path to specify which part of the asset to act on, such as turning off an asset's engine to prevent overheating. Actions are carried out through a series of defined steps, each with specific attributes that determine whether the step retrieves information or executes a remote command.
- **[Service Process Generation for Telemetry Action Definitions](https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_defn_actn_mgmt_generate_svc_proc.htm&release=264.0.0&type=5)**  
    Generate a service process from a telemetry action definition record. Review the changes to be made for the Omniscript-based intake form, update the predefined integration definition and activate the generated service process. Create a catalog and category on Unified Catalog for the service process to launch it from the Action Launcher.