---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ff7b3a13841362aef65614ff7baadb8e2b86d9ffecc1f0468a59b15ecf75888
title: Process Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-process/apex-namespace-process.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-process.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39aa72ca8a33d519caf5ff80eff4e760e4a064a041f12f0a0ee463d468568921
products:
  - Salesforce Platform
---

# Process Namespace

The `Process` namespace provides an interface and classes for passing data between your organization and a flow.

The following are the interfaces and classes in the `Process` namespace.

-   **[Plugin Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-process/plugin/apex-interface-process-plugin.md#plugin-interface)**  


    Allows you to pass data between your organization and a specified flow.

-   **[PluginDescribeResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-process/plugindescriberesult/apex-class-process-plugindescriberesult.md#plugindescriberesult-class)**  


    Describes the input and output parameters for `Process.PluginResult`.

-   **[PluginDescribeResult.InputParameter Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-process/plugindescriberesult-inputparameter/apex-class-process-plugindescriberesult-inputparameter.md#plugindescriberesultinputparameter-class)**  


    Describes the input parameter for `Process.PluginResult`.

-   **[PluginDescribeResult.OutputParameter Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-process/plugindescriberesult-outputparameter/apex-class-process-plugindescriberesult-outputparameter.md#plugindescriberesultoutputparameter-class)**  


    Describes the output parameter for `Process.PluginResult`.

-   **[PluginDescribeResult.ParameterType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-process/plugindescriberesult-parametertype/apex-enum-process-plugindescriberesult-parametertype.md)**  


    Specifies the data types of input and output parameters of the `Process.PluginDescribeResult` class.

-   **[PluginRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-process/pluginrequest/apex-class-process-pluginrequest.md#pluginrequest-class)**  


    Passes input parameters from the class that implements the `Process.Plugin` interface to the flow.

-   **[PluginResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-process/pluginresult/apex-class-process-pluginresult.md#pluginresult-class)**  


    Returns output parameters from the class that implements the `Process.Plugin` interface to the flow.


**See Also**  


-   [*Apex Developer Guide*: Passing Data to a Flow Using the Process.Plugin Interface](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-process-plugin-using.html)

