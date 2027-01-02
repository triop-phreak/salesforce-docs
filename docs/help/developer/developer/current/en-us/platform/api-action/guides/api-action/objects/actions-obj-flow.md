---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad2e41988bd524118e868c22e3960880c8ba82b15138e64c04434ecaac7f823c
title: Flow Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-flow.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdf060d5e97052991bf7b775043af4af1a759657383a10a24f62cb2a5f13b318
products:
  - Salesforce Platform
---

# Flow Actions

Invoke an active autolaunched flow that exists in the current org.

For more information about creating flows, see [Build a Flow](https://help.salesforce.com/HTViewHelpDoc?id=flow_build.htm) in Salesforce Help.

This object is available for autolaunched flows in API version 32.0 and later.

## Supported REST HTTP Methods

**URIs:**

-   Get a list of available flow actions: `/services/data/vXX.X/actions/custom/flow`
-   Invokes the `LargeOrder` flow: `/services/data/vXX.X/actions/custom/flow/LargeOrder`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

Input values vary according to the input variables specified for each flow. For autolaunched flows, the input values vary according to the input variables in that flow.

## Outputs

The Response to an invocation will include `Flow__InterviewStatus` and any output variables defined in the flow. For more information, see [Flow Resource: Variable](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_variable.htm&type=5) in Salesforce Help.

|Output|Type|Description|
|------|----|-----------|
|`Flow__InterviewStatus`|picklist|The status of the flow interview: `Created`, `Started`, `Finished`, `Error`, or `Waiting`.|

## Legacy Support for Process Builder

Processes created with type 'Invocable' in Process Builder can also be invoked via REST, using the endpoint listed above. See [Create a Process](https://help.salesforce.com/apex/HTViewHelpDoc?id=process_create.htm) in Salesforce Help. This object is available for invocable processes in API version 38.0 and later.

Invocable processes always require one of these input parameters:

-   sObject: The sObject itself that you want the process to execute on. The sObject must be of the same object type as the one on which the process is defined.
-   sObjectId: The Id of the sObject record that you want the process to execute on. The record must be of the same object type as the one on which the process is defined.

Invocable processes don't have outputs.

**See Also**  


-   [*Apex Developer Guide* : InvocableMethod Annotation](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_InvocableMethod.htm)
-   [*REST API Developer Guide* : Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_actions_invocable.htm)

