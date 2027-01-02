---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 973076916968977c6bfa49c32ea364de949c4a242099db12d6e0656975e4f14e
title: UserProvisioningPlugin Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-userprovisioning/userprovisioningplugin/apex-class-userprovisioning-userprovisioningplugin.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-userprovisioning-userprovisioningplugin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a3399d4de912cc2646b07d6f471e89efda67e208051c2d5301b5a6335d5753d
products:
  - Salesforce Platform
---

# UserProvisioningPlugin Class

The `UserProvisioningPlugin` base class implements `Process.Plugin` for programmatic customization of the user provisioning process for connected apps.

## Namespace

[UserProvisioning](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-userprovisioning.md)

## Usage

Extending this class gives you a plug-in that can be used Flow Builder as a legacy Apex action, with the following input and output parameters.

|Input Parameter Name|Description|
|:------------------:|:---------:|
|`userProvisioningRequestId`|The unique ID of the request for the plug-in to process.|
|`userId`|The ID of the associated user for the request.|
|`NamedCredDevName`|The unique API name for the named credential to use for a request. The named credential identifies the third-party system and the third-party authentication settings.<br/>When the named credential is set in the User Provisioning Wizard, Salesforce stores the value in the `UserProvisioningConfig.NamedCredentialId` field.|
|`reconFilter`|When collecting and analyzing users on a third-party system, the plug-in uses this filter to limit the scope of the collection.<br/>When the filter is set in the User Provisioning Wizard, Salesforce stores the value in the `UserProvisioningConfig.ReconFilter` field.|
|`reconOffset`|When collecting and analyzing users on a third-party system, the plug-in uses this value as the starting point for the collection.|

|Output Parameter Name|Description|
|:-------------------:|:---------:|
|`Status`|The vendor-specific status of the provisioning operation on the third-party system.|
|`Details`|The vendor-specific message related to the status of the provisioning operation on the third-party system.|
|`ExternalUserId`|The vendor-specific ID for the associated user on the third-party system.|
|`ExternalUsername`|The vendor-specific username for the associated user on the third-party system.|
|`ExternalEmail`|The email address assigned to the user on the third-party system.|
|`ExternalFirstName`|The first name assigned to the user on the third-party system.|
|`ExternalLastName`|The last name assigned to the user on the third-party system.|
|`reconState`|The state of the collecting and analyzing process on the third-party system. When the value is `complete`, the process is finished and a subsequent call to the plug-in is no longer needed, nor made.|
|`nextReconOffset`|When collecting and analyzing users on a third-party system, the process may encounter a transaction limit and have to stop before finishing. The value specified here initiates a call to the plug-in with a new quota limit.|

If you want to add more custom parameters, use the `buildDescribeCall()` method.

## Example

The following example uses the `buildDescribeCall()` method to add a new input parameter and a new output parameter. The example also demonstrates how to bypass the limit of the 10,000 records processed in DML statements in an Apex transaction.


```apex
global with sharing class SampleConnector extends UserProvisioning.UserProvisioningPlugin {

    // Example of adding more input and output parameters to those defined in the base class
    global override Process.PluginDescribeResult buildDescribeCall() { 
        Process.PluginDescribeResult describeResult = new Process.PluginDescribeResult();
        describeResult.inputParameters = new 
            List<Process.PluginDescribeResult.InputParameter>{ 
               new Process.PluginDescribeResult.InputParameter('testInputParam', 
                       Process.PluginDescribeResult.ParameterType.STRING, false)
            }; 

        describeResult.outputParameters = new 
            List<Process.PluginDescribeResult.OutputParameter>{ 
               new Process.PluginDescribeResult.OutputParameter('testOutputParam', 
                       Process.PluginDescribeResult.ParameterType.STRING)
            };
            
        return describeResult;
    }
    
    // Example Plugin that demonstrates how to leverage the reconOffset/nextReconOffset/reconState
    // parameters to create more than 10,000 users. (i.e. go beyond the 10,000 DML limit per transaction)
    
    global override Process.PluginResult invoke(Process.PluginRequest request) {
        Map<String,String> result = new Map<String,String>();
        String uprId = (String) request.inputParameters.get('userProvisioningRequestId');
        UserProvisioning.UserProvisioningLog.log(uprId, 'Inserting Log from test Apex connector');
        UserProvisioningRequest upr = [SELECT id, operation, connectedAppId, state
                   FROM userprovisioningrequest WHERE id = :uprId WITH USER_MODE];
        if (upr.operation.equals('Reconcile')) {
            String reconOffsetStr = (String) request.inputParameters.get('reconOffset');
            Integer reconOffset = 0;
            if (reconOffsetStr != null) {
                reconOffset = Integer.valueOf(reconOffsetStr);
            }
            
            if (reconOffset > 44999) {
                result.put('reconState', 'Completed');
            }
            
            Integer i = 0;
            List<UserProvAccountStaging> upasList = new List<UserProvAccountStaging>();
            for (i = 0; i < 5000; i++) {
                UserProvAccountStaging upas = new UserProvAccountStaging();
                upas.ExternalUserId = i + reconOffset + '';
                upas.ExternalFirstName = upas.ExternalUserId;
                upas.ExternalEmail = 'externaluser@externalsystem.com';
                upas.LinkState = 'Orphaned';
                upas.Status = 'Active';
                upas.connectedAppId = upr.connectedAppId;
                upasList.add(upas);
            }
            insert as user upasList;
            result.put('nextReconOffset', reconOffset + 5000 + '');
        }
        
        return new Process.PluginResult(result);
    }
}
    
```

-   **[UserProvisioningPlugin Methods](#userprovisioningplugin-methods)**  


## UserProvisioningPlugin Methods

The following are methods for `UserProvisioningPlugin`.

-   **[buildDescribeCall()](#builddescribecall)**  


    Use this method to add more input and output parameters to those defined in the base class.

-   **[describe()](#describe)**  


    Returns a `Process.PluginDescribeResult` object that describes this method call.

-   **[getPluginClassName()](#getpluginclassname)**  


    Returns the name of the class implementing the plugin.

-   **[invoke(request)](#invokerequest)**  


    Primary method that the system invokes when the class that implements the interface is instantiated.


### buildDescribeCall()

Use this method to add more input and output parameters to those defined in the base class.

#### Signature

`public Process.PluginDescribeResult buildDescribeCall()`



#### Return Value

Type: [Process.PluginDescribeResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-process/plugindescriberesult/apex-class-process-plugindescriberesult.md#plugindescriberesult-class)

### describe()

Returns a `Process.PluginDescribeResult` object that describes this method call.

#### Signature

`public Process.PluginDescribeResult describe()`



#### Return Value

Type: [Process.PluginDescribeResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-process/plugindescriberesult/apex-class-process-plugindescriberesult.md#plugindescriberesult-class)

### getPluginClassName()

Returns the name of the class implementing the plugin.

#### Signature

`public String getPluginClassName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### invoke(request)

Primary method that the system invokes when the class that implements the interface is instantiated.

#### Signature

`public Process.PluginResult invoke(Process.PluginRequest request)`



#### Parameters

-   **_request_**:

    Type: [Process.PluginRequest](https://developer.salesforce.com/docs/platform/apex-ref/ns-process/pluginrequest/apex-class-process-pluginrequest.md#pluginrequest-class)


#### Return Value

Type: [Process.PluginDescribeResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-process/plugindescriberesult/apex-class-process-plugindescriberesult.md#plugindescriberesult-class)

