---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e32a3625ecaceed92da3ae42d54213c48fc12c3ad1e80ae623036b66f438c1fb
title: Using the Process.PluginRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/process/apex-plugin-request.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-plugin-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94564c2c2146ef31fb8de1c6033170191a378edec27d394b4ae051df33d2e199
products:
  - Salesforce Platform
---



# Using the `Process.PluginRequest` Class

The `Process.PluginRequest` class passes input parameters from the class that implements the interface to the flow.

**tip:** We recommend using the `@InvocableMethod` annotation instead of the `Process.Plugin` interface.

-   The interface doesn’t support Blob, Collection, and sObject, data types, and it doesn’t support bulk operations. After you implement the interface on a class, the class can be referenced only from flows.
-   The annotation supports all data types and bulk operations. After you implement the annotation on a class, the class can be referenced from flows, processes, and the Custom Invocable Actions REST API endpoint.
-   Legacy Apex actions aren’t supported in auto-layout in Flow Builder. Legacy Apex actions are only available to be added in free-form in Flow Builder. Existing actions can be edited in both auto-layout and free-form mode.
-   You can customize how invocable actions created with `@InvocableMethod` appear in Flow Builder by using the InvocableActionExtension metadata file. Control parameter order, add picklists, create custom headers, and build partial custom property editors.

This class has no methods.

Constructor signature:



```apex
Process.PluginRequest (Map<String,Object>)
```


Here’s an example of instantiating the `Process.PluginRequest` class with one input parameter.



```apex
 Map<String,Object> inputParams = new Map<String,Object>();
            string feedSubject = 'Flow is alive';
            InputParams.put('subject', feedSubject);
            Process.PluginRequest request = new Process.PluginRequest(inputParams);
```

## Code Example

In this example, the code returns the subject of a Chatter post from a flow and posts it to the current user's feed.



```apex
global Process.PluginResult invoke(Process.PluginRequest request) {
        // Get the subject of the Chatter post from the flow
        String subject = (String) request.inputParameters.get('subject');

        // Use the Chatter APIs to post it to the current user's feed
        FeedPost fpost = new FeedPost();
        fpost.ParentId = UserInfo.getUserId();
        fpost.Body = 'Flow Update: ' + subject;
        insert fpost;

        // return to Flow
        Map<String,Object> result = new Map<String,Object>();
        return new Process.PluginResult(result);
    }

    // describes the interface
    global Process.PluginDescribeResult describe() {
        Process.PluginDescribeResult result = new Process.PluginDescribeResult();
        result.inputParameters = new List<Process.PluginDescribeResult.InputParameter>{
            new Process.PluginDescribeResult.InputParameter('subject',
            Process.PluginDescribeResult.ParameterType.STRING, true)
            };
        result.outputParameters = new List<Process.PluginDescribeResult.OutputParameter>{ };
        return result;
    }
}
```
