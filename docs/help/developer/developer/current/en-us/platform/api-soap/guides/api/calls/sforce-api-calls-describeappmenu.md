---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e065d52b1b4444859c5d76be1af265236d4816b74f121f100e9285eb3e3146af
title: describeAppMenu()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describeappmenu.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeappmenu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d583b9d1e28fd149f3b15aff2c33e28adf668ea8e0f4687e4806c8b0553f73ee
products:
  - Salesforce Platform
---

# `describeAppMenu()`

Retrieves metadata about items either in the Salesforce mobile app navigation menu or the Salesforce dropdown app menu.

This call is available in API version 29.0 and later.

If you’re accessing the API using a custom community URL, the `describeAppMenu()` call retrieves the tab set associated with the community ID you specify.

## Syntax

```java
DescribeAppMenuResult describeResult = connection.describeAppMenu(String appMenuType, String networkId);
```

## Code Sample—Java

This code sample shows how to get the menu items from the Salesforce mobile app navigation menu.



```java
public void describeAppMenu() {
    try {
        //The following two lines are equivalent
        DescribeAppMenuResult describe = connection.describeAppMenu("Salesforce1", "");
        DescribeAppMenuResult appMenu = getClient().describeAppMenu(AppMenuType.Salesforce1);

        for (DescribeAppMenuItem menuItem : appMenu.getAppMenuItems()) {

            if (menuItem.getType() == "Tab.apexPage") {

                String visualforceUrl = menuItem.getContent();

                System.out.println("URL to Visualforce page: " + visualforceUrl);

            }

        }

    } catch (ConnectionException ce) {
        ce.printStackTrace();
    }
}
```

## Arguments

| Name          | Type   | Description                                                                                                                                                                                                                                                                                                                             |
| ------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `appMenuType` | string | Restricts the menu data returned to the specified menu type. Valid values are: <ul><li>`AppSwitcher`—to retrieve the data from the Salesforce dropdown app menu</li><li>`Salesforce1`—to retrieve the data from the Salesforce mobile app navigation menu</li><li>`NetworkTabs`—to retrieve the data from a community tab set</li></ul> |
| `networkId`   | ID     | If the `appMenuType` is set to `NetworkTabs`, enter the ID of the community to retrieve the tab set from. If `appMenuType` is not `NetworkTabs`, this field must be null or empty.                                                                                                                                                      |

## Response

[DescribeAppMenuResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeappmenuresult.md)

## Faults

[`InvalidOrNullForRestrictedPicklist`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)
