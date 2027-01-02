---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09a6ec30d7e64ba96a07f43b27f301a37f7cf88cbfce6e73163e49a326b46dfd
title: describeQuickActions()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describequickactions.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describequickactions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6d1cf7a56bee5e84843fd0a84a15d4935f1992551cbe057463d9778934bee2a
products:
  - Salesforce Platform
---

# `describeQuickActions()`

Retrieves details about specified actions.

## Syntax

```nolang
DescribeQuickActionResult[] = connection.describeQuickActions(string[] quickActionNames);
```

## Usage

Use the `describeQuickActions()` call to retrieve details for specified actions. In API version 28.0, the `describeQuickActions()` call takes the action name in the form of _ParentEntity_._ActionName_. In API version 29.0 and greater, it takes the action name in the form of _ContextEntity_._ActionName_. Returns an array of DescribeQuickActionResult. For example, you can first call [`describeAvailableQuickActions()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeavailablequickactions.md) for a list of actions available for a specified context and then use `describeQuickActions()` to obtain details about specific actions.

**note:** In API version 46.0 and later, the `apiName` for a global quick action can include the prefix `Global.` in a `describeQuickActions()` request body. The request body also accepts global quick action API names without the prefix.

**note:** The `describeQuickActions()` call doesn’t return results for actions created in your org if the Apex class was installed as part of a managed package.

## Sample—Java

This sample retrieves and displays publisher action details for a create action on the Account object.

```java
public void example() throws Exception {
    DescribeQuickActionResult[] result =
        conn.describeQuickActions(new String[]
            { "Account.QuickCreateContact", "Account.QuickCreateTask" });
    for(DescribeQuickActionResult r : result) {
        assert r != null;
    DescribeQuickActionDefaultValue [] describeQuickActionDefaultValues = r.getDefaultValues();
    for(DescribeQuickActionDefaultValue defaultValue : describeQuickActionDefaultValues) {
        System.out.println("Target Object Field:  " + defaultValue.getField() );
        System.out.println("Target Object Field's default Value:  " + defaultValue.getDefaultValue );
}
        System.out.println("Action name: " + r.getName());
        System.out.println("Action label: " + r.getLabel());
        System.out.println("ParentOrContext object: " + r.getSourceSobjectType());
        System.out.println("Target object: " + r.getTargetSobjectType());
        System.out.println("Target object record type: " + r.getTargetRecordTypeId());
        System.out.println("Relationship field: " + r.getTargetParentField());
        System.out.println("Quick action type: " + r.getType());
        System.out.println("VF page name for custom actions: " +
        r.getVisualforcePageName());
        System.out.println("Icon name: " + r.getIconName());
        System.out.println("Icon URL: " + r.getIconUrl());
        System.out.println("Mini icon URL: " + r.getMiniIconUrl());
        assert r.getLayout() != null;
        System.out.println("Height of VF page for custom actions: " + r.getHeight());
        System.out.println("Width of VF page for custom actions: " + r.getWidth());
    }
}
```

## Arguments

| Name           | Type     | Description                                |
| -------------- | -------- | ------------------------------------------ |
| `quickActions` | string[] | An array of quick actions to be retrieved. |

## Response

[DescribeQuickActionResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describequickactionresult.md)
