---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ad13ff092d4106acb61f53733da89df0fdc4a4a8a4f631aa08f5b147a74bacb
title: Passing Data to a Flow Using the Process.Plugin Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/process/apex-process-plugin-using.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-process-plugin-using.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc56287afa5c1b24ded7cb919e5680973992825537863b3dba57c77698c33caf
products:
  - Salesforce Platform
---

# Passing Data to a Flow Using the `Process.Plugin` Interface

`Process.Plugin` is a built-in interface that lets you process data within your org and pass it to a specified flow. The interface exposes Apex as a service, which accepts input values and returns output back to the flow.

**tip:** We recommend using the `@InvocableMethod` annotation instead of the `Process.Plugin` interface.

- The interface doesn’t support Blob, Collection, and sObject, data types, and it doesn’t support bulk operations. After you implement the interface on a class, the class can be referenced only from flows.
- The annotation supports all data types and bulk operations. After you implement the annotation on a class, the class can be referenced from flows, processes, and the Custom Invocable Actions REST API endpoint.
- Legacy Apex actions aren’t supported in auto-layout in Flow Builder. Legacy Apex actions are only available to be added in free-form in Flow Builder. Existing actions can be edited in both auto-layout and free-form mode.
- You can customize how invocable actions created with `@InvocableMethod` appear in Flow Builder by using the InvocableActionExtension metadata file. Control parameter order, add picklists, create custom headers, and build partial custom property editors.

When you define an Apex class that implements the `Process.Plugin` interface in your org, it's available in Flow Builder as a legacy Apex action.

`Process.Plugin` has these top-level classes.

- [`Process.PluginRequest`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Process_PluginRequest.htm) passes input parameters from the class that implements the interface to the flow.
- [`Process.PluginResult`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Process_PluginResult.htm) returns output parameters from the class that implements the interface to the flow.
- [`Process.PluginDescribeResult`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Process_PluginDescribeResult.htm) passes input parameters from a flow to the class that implements the interface. This class determines the input parameters and output parameters needed by the `Process.PluginResult` plug-in.

When you write Apex unit tests, instantiate a class and pass it into the interface `invoke` method. To pass in the parameters that the system needs, create a map and use it in the constructor. For more information, see [Using the Process.PluginRequest Class](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-plugin-request.md).

- **[Implementing the Process.Plugin Interface](https://developer.salesforce.com/docs/platform/apex-dev/references/process/apex-process-plugin.md)**


    `Process.Plugin` is a built-in interface that allows you to pass data between your organization and a specified flow.

- **[Using the Process.PluginRequest Class](https://developer.salesforce.com/docs/platform/apex-dev/references/process/apex-plugin-request.md)**


    The `Process.PluginRequest` class passes input parameters from the class that implements the interface to the flow.

- **[Using the Process.PluginResult Class](https://developer.salesforce.com/docs/platform/apex-dev/references/process/apex-plugin-result.md)**


    The `Process.PluginResult` class returns output parameters from the class that implements the interface to the flow.

- **[Using the Process.PluginDescribeResult Class](https://developer.salesforce.com/docs/platform/apex-dev/references/process/apex-plugin-describe-result.md)**


    Use the `Process.Plugin` interface `describe` method to dynamically provide both input and output parameters for the flow. This method returns the `Process.PluginDescribeResult` class.

- **[Process.Plugin Data Type Conversions](https://developer.salesforce.com/docs/platform/apex-dev/references/process/apex-plugin-datatype-conversions.md)**


    Understand how data types are converted between Apex and the values returned to the `Process.Plugin`. For example, text data in a flow converts to string data in Apex.

- **[Sample Process.Plugin Implementation for Lead Conversion](https://developer.salesforce.com/docs/platform/apex-dev/references/process/apex-process-plugin-example-lead-convert.md)**


    In this example, an Apex class implements the `Process.Plugin` interface and converts a lead into an account, contact, and optionally, an opportunity. Test methods for the plug-in are also included. This implementation can be called from a flow via a legacy Apex action.
