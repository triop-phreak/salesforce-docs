---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2333cb2b0eaf5b3d125f623ad7634e33a88a9bcf02ee320613baeaef94e488b
title: ConnectorTestUtil Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-userprovisioning/connectortestutil/apex-class-userprovisioning-connectortestutil.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-userprovisioning-connectortestutil.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a38f70c4ace3f3f6e52542e42436dc8d750b3b99ba2d8613005c8878b71357e
products:
  - Salesforce Platform
---

# ConnectorTestUtil Class

Enables developers to write Apex test classes for connectors used by the connected app provisioning solution. This class simulates provisioning for the associated app.

## Namespace

[UserProvisioning](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-userprovisioning.md)

## Usage

Use this class for connector-based test accelerators. You can invoke it only from within an Apex test.

## Example

This example creates an instance of a connected app, gets a value, and checks whether the value is correct. The test is simply a row inserted in the database table.


```java

        @IsTest 
        private with sharing class SCIMCreateUserPluginTest {
        public static void callPlugin(Boolean validInputParams) {
        
        //Create an instance of a connected app
        ConnectedApplication capp =UserProvisioning.ConnectorTestUtil.createConnectedApp('TestApp');
        Profile p = [SELECT Id FROM Profile WHERE Name='Standard User' WITH USER_MODE];
        //Create a user
        User user = new User(username='testuser1@scimuserprov.test', Firstname= 'Test', Lastname='User1', email='testuser1@testemail.com',
        FederationIdentifier='testuser1@testemail.com', profileId= p.Id, communityNickName='tuser1', alias='tuser', TimeZoneSidKey='GMT', 
        LocaleSidKey='en_US', EmailEncodingKey='ISO-8859-1', LanguageLocaleKey='en_US');
        //insert user into a row in the database table
        insert as user user;
        //Create a UPR
        UserProvisioningRequest upr = new UserProvisioningRequest(appname = capp.name, connectedAppId=capp.id, operation='Create', 
        state='New', approvalStatus='NotRequired',salesforceUserId=user.id);
        
        //Insert the UPR to test the flow end to end
        insert as user upr;
       }}
     
```

-   **[ConnectorTestUtil Method](#connectortestutil-method)**  


**See Also**  


-   [*Salesforce Help*: User Provisioning for Connected Apps](https://help.salesforce.com/articleView?id=connected_app_user_provisioning.htm)

## ConnectorTestUtil Method

The `ConnectorTestUtil` class has 1 method.

-   **[createConnectedApp(connectedAppName)](#createconnectedappconnectedappname)**  


    Creates an instance of a connected app to simulate provisioning.


### createConnectedApp(connectedAppName)

Creates an instance of a connected app to simulate provisioning.

#### Signature

`public static ConnectedApplication createConnectedApp(String connectedAppName)`



#### Parameters

-   **_connectedAppName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the connected app to test for provisioning.


#### Return Value

Type: ConnectedApplication

The instance of the connected app to test for provisioning.

