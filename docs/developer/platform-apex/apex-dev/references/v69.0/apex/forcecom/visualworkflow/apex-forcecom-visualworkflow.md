---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3128eaa0b8d72795e3d2b4c0a0b07b0ab400c70a708d082775cccb95f276f1d7
title: Flows
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/visualworkflow/apex-forcecom-visualworkflow.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-forcecom-visualworkflow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3c0e8fc0a735e9a4ab707728184ac03c79fd6cd02ef6fb5d8fa2adc0c3454af
products:
  - Salesforce Platform
---

# Flows

Flow Builder lets admins build applications, known as _flows_, that automate a business process. Flows collect data and perform actions in your Salesforce org or an external system.

For example, you can create a flow to script calls for a customer support center or to generate real-time quotes for a sales team. You can embed a flow in a Visualforce page or Aura component and access it in an Apex controller.

For more information about how to start a flow from Apex, see [Apex Reference Guide: Interview Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/flow_interview_class.htm#flow_interview_class).

You can customize how your Apex invocable actions appear and behave in Flow Builder by using the InvocableActionExtension metadata file. Control input parameter order and grouping, provide picklist values, add custom headers, and create partial custom property editors for improved configuration experiences. For more information, see [Extend Invocable Action Configuration in Flow Builder](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-forcecom-flow-invocable-action-extension-customize-input-order-example.md).

- **[Getting Flow Variables](https://developer.salesforce.com/docs/platform/apex-dev/references/visualworkflow/apex-forcecom-visualworkflow-vars.md)**


    You can retrieve flow variables for a specific flow in Apex.

- **[Making Callouts to External Systems from Invocable Actions](https://developer.salesforce.com/docs/platform/apex-dev/references/visualworkflow/apex-forcecom-flow-invocable-action-callout.md)**


    When you define a method that runs as an invocable action in a screen flow and makes a callout to an external system, use the `callout` modifier.

- **[Extend Invocable Action Configuration in Flow Builder](https://developer.salesforce.com/docs/platform/apex-dev/references/visualworkflow/apex-forcecom-flow-invocable-action-extension-customize-input-order-example.md)**


    Simplify the configuration of Apex invocable actions in Flow Builder by using the InvocableActionExtension metadata file. Create partial custom property editors for one or more input parameters that don't require updates when you introduce new versions of your action. Define dynamic or static picklists for input parameters and control input parameter display order and grouping. You can also add a custom header to your property editor.

- **[Passing Data to a Flow Using the Process.Plugin Interface](https://developer.salesforce.com/docs/platform/apex-dev/references/process/apex-process-plugin-using.md)**


    `Process.Plugin` is a built-in interface that lets you process data within your org and pass it to a specified flow. The interface exposes Apex as a service, which accepts input values and returns output back to the flow.
