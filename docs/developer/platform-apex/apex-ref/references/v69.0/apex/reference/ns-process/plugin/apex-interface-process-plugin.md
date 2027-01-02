---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7bac0e35925d04878bbbcf3b16df3be094cf1010ac03660e9d69d74e3d487e96
title: Plugin Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-process/plugin/apex-interface-process-plugin.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-process-plugin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 589452c5024d85b0aa249f57f3364857886764f2d622539c5432612b9ff30454
products:
  - Salesforce Platform
---



# Plugin Interface

Allows you to pass data between your organization and a specified flow.

## Namespace

[Process](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-process.md)

**tip:** We recommend using the `@InvocableMethod` annotation instead of the `Process.Plugin` interface.

-   The interface doesn’t support Blob, Collection, and sObject, data types, and it doesn’t support bulk operations. After you implement the interface on a class, the class can be referenced only from flows.
-   The annotation supports all data types and bulk operations. After you implement the annotation on a class, the class can be referenced from flows, processes, and the Custom Invocable Actions REST API endpoint.
-   Legacy Apex actions aren’t supported in auto-layout in Flow Builder. Legacy Apex actions are only available to be added in free-form in Flow Builder. Existing actions can be edited in both auto-layout and free-form mode.
-   You can customize how invocable actions created with `@InvocableMethod` appear in Flow Builder by using the InvocableActionExtension metadata file. Control parameter order, add picklists, create custom headers, and build partial custom property editors.


-   **[Plugin Methods](#plugin-methods)**  

-   **[Plugin Example Implementation](#plugin-example-implementation)**  


## Plugin Methods

The following are instance methods for `Plugin`.

-   **[describe()](#describe)**  


    Returns a `Process.PluginDescribeResult` object that describes this method call.

-   **[invoke(request)](#invokerequest)**  


    Primary method that the system invokes when the class that implements the interface is instantiated.


### describe()

Returns a `Process.PluginDescribeResult` object that describes this method call.

#### Signature

`public Process.PluginDescribeResult describe()`



#### Return Value

Type: [Process.PluginDescribeResult](https://developer.salesforce.com/docs/platform/apex-ref/references/plugindescriberesult/apex-class-process-plugindescriberesult.md#plugindescriberesult-class)

### invoke(request)

Primary method that the system invokes when the class that implements the interface is instantiated.

#### Signature

`public Process.PluginResult invoke(Process.PluginRequest request)`



#### Parameters

-   **_request_**:

    Type: [Process.PluginRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/pluginrequest/apex-class-process-pluginrequest.md#pluginrequest-class)


#### Return Value

Type: [Process.PluginResult](https://developer.salesforce.com/docs/platform/apex-ref/references/pluginresult/apex-class-process-pluginresult.md#pluginresult-class)

## Plugin Example Implementation


```apex
global with sharing class flowChat implements Process.Plugin { 

// The main method to be implemented. The Flow calls this at run time.
global Process.PluginResult invoke(Process.PluginRequest request) { 
        // Get the subject of the Chatter post from the flow
        String subject = (String) request.inputParameters.get('subject');
        
        // Use the Chatter APIs to post it to the current user's feed
        FeedItem fItem = new FeedItem(); 
        fItem.ParentId = UserInfo.getUserId(); 
        fItem.Body = 'Flow Update: ' + subject; 
        insert fItem; 

        // return to Flow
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

### Test Class

The following is a test class for the above class.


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

