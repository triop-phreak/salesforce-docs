---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f0825d1e40467d917e5098455386674ee1fdca712a44349ca6f63b3a095e728
title: performQuickActions()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-performquickactions.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-performquickactions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aab5397666177ba08b040c530e888d0b6e6d5efa00400c76eb6f94a4e6561be7
products:
  - Salesforce Platform
---

# performQuickActions()

Executes quick actions of type create or update.

## Syntax

```nolang
PerformQuickActionResult[] = connection.performQuickActions(PerformQuickActionRequest PerformQuickActionRequest[]);
```

## Usage

Use the `performQuickActions()` call to perform a specific quick action. Returns an array of PerformQuickActionResult objects.

**note:** In API version 46.0 and later, the `apiName` for a global quick action can include the prefix `Global.` in a `performQuickActions()` request body. The request body also accepts global quick action API names without the prefix.

**note:** If you’re accessing the API using a custom community URL and you use the `performQuickActions()` call to create a group, the group is only available within that community.

**note:** The OutgoingEmail entity can be created only via calls from the performQuickAction API.

## Sample—Java

This sample uses a quick action to create a new contact.

```java
public void example() throws Exception {

    PerformQuickActionRequest req = new PerformQuickActionRequest();

    Contact con = new Contact();
    con.setLastName("Smith");

    req.setQuickActionName("Account.QuickCreateContact");
    req.setParentId("001D000000JSaHa");
/* For version 29.0 and greater, use setContextId */
    req.setRecords(new SObject[] { con });  //you can only save one record here
    PerformQuickActionResult[] pResult =
        conn.performQuickActions(new PerformQuickActionRequest[] { req } );
    for(PerformQuickActionResult pr : pResult) {
        assert pr.getSuccess();
        assert pr.getCreated();
        assert pr.getErrors().length == 0;
        System.out.println("Id of the record created: " + pr.getIds()[0]);
        System.out.println("Id of the feeditem for action performed: " +
            pr.getFeedItemIds()[0]);
    }
}
```

## Arguments

| Name           | Type                                              | Description                    |
| -------------- | ------------------------------------------------- | ------------------------------ |
| `quickActions` | [PerformQuickActionRequest](#performquickactions) | The action request to perform. |

## PerformQuickActionRequest

| Name                | Type      | Description                                                                                                                                                                                                                                        |
| ------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `parentOrContextId` | ID        | <ul><li>In API version 28.0, `parentId` is the ID of the sObject on which to create a record for the request.</li><li>In API version 29.0 and greater, `contextId` is the ID of the context on which to create a record for the request.</li></ul> |
| `quickActionName`   | string    | The parent or context sObject and action name—for example, Opportunity.QuickCreateOpp.                                                                                                                                                             |
| `records`           | SObject[] | The record to be created. Only one record can be saved at a time.                                                                                                                                                                                  |

## Response

[PerformQuickActionResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-performquickactionresult.md)
