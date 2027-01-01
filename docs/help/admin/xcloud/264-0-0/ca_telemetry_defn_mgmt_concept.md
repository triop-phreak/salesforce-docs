---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e6f6a56197f73025206e5e7d85df551781624bae0a3c731b44f5b58db4ab4c9
title: Learn About Telemetry Definition and Action Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ca_telemetry_defn_mgmt_concept.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_defn_mgmt_concept.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2675d8f2c31658997846f8b59e922dd376efaeb2f5f696eb3a1f71e98f6d6b61
description: Use the capabilities of Telemetry Definition and Action Management to achieve various business outcomes.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Learn About Telemetry Definition and Action Management

Use the capabilities of Telemetry Definition and Action Management to achieve various business outcomes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.ca_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Connected Assets features.">View edition availability</a>.</td></tr></tbody></table>

## What is a telemetry definition?

- To communicate with systems such as Salesforce and its primary telematics service provider, a connected asset can have hundreds of sensors to read and gather values from. Similarly, they can have actuators to perform remote actions in near real time.
- Admins can use telemetry definitions to define a logical structure of sensors and, or actuators of an asset model. These structures can be used to send a telemetry signal, a data signal that carries telemetry data remotely, from a connected asset.
- Telemetry definitions consist of component structures that define the components in the telemetry definition to send signals, represented in a JSON format. Users can capture the changes in a structure in telemetry definition version records.

## What is a telemetry action definition?

- Admins can configure actions based on the created telemetry definition versions. A telemetry action definition record captures the signals sent to the actuator(s) of a connected asset, such as getting the current status of a component, or sending a request to perform a remote action on a component. For example, a customer support rep, on behalf of a customer, wants to send a remote command for operating the HVAC system of machinery.
- The hierarchical path representing the target component in the telemetry system of a connected asset where the action is targeted is the Target Component Path. Each telemetry action definition requires telemetry action definition steps to be defined within step groups to specify these target component paths for carrying out a remote operation, such as a retrieve or a submit operation.
- A telemetry action definition step, in turn, requires attributes to define whether that step is supposed to fetch any information or to execute an action, or both. Admins can configure the behavior of this step using telemetry action definition step attributes.

## What is the use of Telemetry Definition and Action Management?

- To carry out a remote action, users would need to create a service process and define the custom attributes, generate an Omniscript-based intake form, attach a fulfillment flow and an integration definition for it. But there can be a large number of configurations for a connected asset, thus making the manual creation of such service processes a tedious and time-consuming job.
- Telemetry Definition and Action Management reduces that mammoth effort by generating service processes based on the defined telemetry definitions and telemetry action definitions through service automation connect APIs.
- When a telemetry action definition is activated, all the appropriate data is collected from the corresponding telemetry action definition and the service automation connect APIs are invoked to automatically generate a service process, creating a telemetry action related process record.
- Once a service process is generated, users can leverage Unified Catalog to customize the generated process and carry out remote actions using the Action Launcher on a specific Asset record page.