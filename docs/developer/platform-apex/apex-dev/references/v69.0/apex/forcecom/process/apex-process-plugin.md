---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b8b183f7ebb0a36e3f1e5249c0effb4912ffcd7b8834f065487f4c2b1480886
title: Implementing the Process.Plugin Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/process/apex-process-plugin.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-process-plugin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 601e4771f4358cbd4c6e6369f0e23d03da895b8b5db44db92c0fabc158be175f
products:
  - Salesforce Platform
---



# Implementing the Process.Plugin Interface

`Process.Plugin` is a built-in interface that allows you to pass data between your organization and a specified flow.

**tip:** We recommend using the `@InvocableMethod` annotation instead of the `Process.Plugin` interface.

-   The interface doesn’t support Blob, Collection, and sObject, data types, and it doesn’t support bulk operations. After you implement the interface on a class, the class can be referenced only from flows.
-   The annotation supports all data types and bulk operations. After you implement the annotation on a class, the class can be referenced from flows, processes, and the Custom Invocable Actions REST API endpoint.
-   Legacy Apex actions aren’t supported in auto-layout in Flow Builder. Legacy Apex actions are only available to be added in free-form in Flow Builder. Existing actions can be edited in both auto-layout and free-form mode.
-   You can customize how invocable actions created with `@InvocableMethod` appear in Flow Builder by using the InvocableActionExtension metadata file. Control parameter order, add picklists, create custom headers, and build partial custom property editors.

The class that implements the `Process.Plugin` interface must call these methods.

| Name       | Arguments                                                                              | Return Type                                                                                                  | Description                                                                                          |
| ---------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `describe` |                                                                                        | [`Process.PluginDescribeResult`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-plugin-describe-result.md#using-the-processplugindescriberesult-class) | Returns a `Process.PluginDescribeResult` object that describes this method call.                     |
| `invoke`   | [`Process.PluginRequest`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-plugin-request.md#using-the-processpluginrequest-class) | [`Process.PluginResult`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-plugin-result.md#using-the-processpluginresult-class)                          | Primary method that the system invokes when the class that implements the interface is instantiated. |

## Example Implementation



```apex
global with sharing class flowChat implements Process.Plugin {

// The main method to be implemented. The flow calls this at runtime.
global Process.PluginResult invoke(Process.PluginRequest request) {
        // Get the subject of the Chatter post from the flow
        String subject = (String) request.inputParameters.get('subject');

        // Use the Chatter APIs to post it to the current user's feed
        FeedItem fItem = new FeedItem();
        fItem.ParentId = UserInfo.getUserId();
        fItem.Body = 'Flow Update: ' + subject;
        insert fItem;

        // return to flow
        Map<String,Object> result = new Map<String,Object>();
        return new Process.PluginResult(result);
    }

    // Returns the describe information for the interface
    global Process.PluginDescribeResult describe() {
        Process.PluginDescribeResult result = new Process.PluginDescribeResult();
        result.Name = 'flowchatplugin';
        result.Tag = 'chat';
        result.inputParameters = new
           List<Process.PluginDescribeResult.InputParameter>{
               new Process.PluginDescribeResult.InputParameter('subject',
               Process.PluginDescribeResult.ParameterType.STRING, true)
            };
        result.outputParameters = new
           List<Process.PluginDescribeResult.OutputParameter>{ };
        return result;
    }
}


```

## Test Class

The following is a test class for the preceding class.



```apex
@IsTest
private with sharing class flowChatTest {

    @IsTest
    static void flowChatTests() {

        flowChat plugin = new flowChat();
        Map<String,Object> inputParams = new Map<String,Object>();

        string feedSubject = 'Flow is alive';
        InputParams.put('subject', feedSubject);

        Process.PluginRequest request = new Process.PluginRequest(inputParams);

        plugin.invoke(request);
    }
}


```
