---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e715f55185f0c8d984e6a07ece1618348edf9f234ec0d5b918e39f0f61805e7a
title: Calls and the Partner WSDL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/partner/calls-and-the-partner-wsdl.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/calls-and-the-partner-wsdl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91e4458c81dcfa4420e009402a593995ff8151fa73e5594bff39e9e1ca7d34ce
products:
  - Salesforce Platform
---

# Calls and the Partner WSDL

The partner WSDL file defines exactly the same API calls found in the enterprise WSDL file. A client application using the partner WSDL will likely use the following API calls to determine an organization’s metadata:

| Task / Call                                                            | Description                                                                                                                                                                                                                                                                                          |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`describeGlobal()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describeglobal.md)      | Retrieves a list of available objects for your organization’s data.                                                                                                                                                                                                                                  |
| [`describeLayout()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describelayout.md)      | Retrieves metadata about page layouts for the specified object type.                                                                                                                                                                                                                                 |
| [`describeSObject()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describesobject.md)    | `describeSObject()` has been superseded by `describeSObjects()`.                                                                                                                                                                                                                                     |
| [`describeSObjects()` ](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describesobjects.md) | Use to obtain metadata for a given object. You can first call to retrieve a list of all objects for your organization, then iterate through the list and use to obtain metadata about individual objects.                                                                                            |
| [`describeTabs()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describetabs.md)          | In the user interface, users have access to standard apps (and may also have access to custom apps) as listed in the Lightning Platform app menu at the top of the page. Selecting a standard app or custom app in the user interface allows the user to switch between the listed apps at any time. |

To explore an organization’s metadata, a client application can:

1.  Call `describeGlobal()` to obtain a list of available objects.
2.  In the returned [DescribeGlobalResult](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describeglobal-describeglobalresult.md) object, retrieve an array of [DescribeGlobalSObjectResult](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describeglobal-describeglobalresult.md#describeglobalsobjectresult) objects by calling [`sobjects`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describeglobal-describeglobalresult.md).
3.  Get the sObject type name for each returned sObject by calling `name` on the DescribeGlobalSObjectResult objects.
4.  The DescribeGlobalSObjectResult object provides some metadata about the sObject, such as whether the sObject is createable or updateable. If you want to get more information about particular sObjects, like their fields and child relationships, call `describeSObjects()` by passing it an array of the sObject type names that you’re interested in obtaining more information about.

## sObject Reference Reuse

An sObject reference can't be reused within a single operation.

Use a different reference. For example, the following code snippet creates an account and contact with a custom field and an event using two different references:

```nolang
SObject account = new com.sforce.soap.partner.sobject.wsc.SObject();
    account.setType("Account");
    account.setField("Name","myAccount");
    account.setField("XID1__c", "1");
    SObject refAcc1 = new com.sforce.soap.partner.sobject.wsc.SObject();
    refAcc1.setType("Account");
    refAcc1.setField("XID1__c", "1");
    SObject refAcc2 = new com.sforce.soap.partner.sobject.wsc.SObject();
    refAcc2.setType("Account");
    refAcc2.setField("XID1__c", "1");

    SObject contact = new com.sforce.soap.partner.sobject.wsc.SObject();
    contact.setType("Contact");
    contact.setField("LastName", "LName");
    contact.setField( "XID2__c", "2");
    contact.setField( "Account", refAcc1);
    SObject refCon = new com.sforce.soap.partner.sobject.wsc.SObject();
    contact.setType("Contact");
    contact.setField( "XID2__c", "2");


    SObject event = new com.sforce.soap.partner.sobject.wsc.SObject();
    contact.setType("Event");
    contact.setField("Subject", "myEvent");
    contact.setField( "ActivityDateTime", Calendar.getInstance());
    contact.setField("DurationInMinutes", 60);
    contact.setField("Who", refCon);
    contact.setField("What", refAcc2);

    client.create(new SObject[] { account, contact, event}); // exception thrown here
```

Any call that takes a parameter of the form `sObject[] sObjects` is subject to this limitation.

**See Also**

- [_Setting Up Your Java Developer Environment_: Install the Web Services Connector (WSDL-Based APIs)](https://developer.salesforce.com/docs/atlas.en-us.salesforce_developer_environment_tipsheet.meta/salesforce_developer_environment_tipsheet/salesforce_developer_environment_wsc.htm)
