---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59e5e7a8e7c7dd425a3f9e8501f43b584878f68e1ceea84899e21b4129a965ce
title: describeAllTabs()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describealltabs.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describealltabs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5fc21e37397da4caa8a5a5a1fd7434d072fa8ab8a5b7bf274889509c6fa8608f
products:
  - Salesforce Platform
---

# `describeAllTabs()`

Returns information about all the tabs, including Lightning page tabs, available to the logged-in user, regardless of whether the user has chosen to hide tabs in his own user interface via the All Tabs (**+**) tab customization feature.

## Syntax

```java
DescribeTab [] = connection.describeAllTabs();
```

## Usage

Use the `describeAllTabs()` call to obtain information about all the tabs that are available to the logged-in user.

Alternately, use `describeTabs()` if you want information only about the tabs that display in the Salesforce user interface for the logged-in user.

## Sample Code—Java

This sample calls `describeAllTabs()`, which returns an array of DescribeTab results.



```codesegment
public void describeAllTabsSample() {
  try {
    // Describe tabs
    DescribeTab[] tabs = connection.describeAllTabs();
    System.out.println("There are " + tabs.length +
        " tabs available to you.");

      // Iterate through the returned tabs
      for (int j = 0; j < tabs.length; j++) {
        DescribeTab tab = tabs[j];
        System.out.println("\tTab " + (j + 1) + ":");
        System.out.println("\t\tName: " + tab.getName());
        System.out.println("\t\t\Associated SObject" + tab.getSobjectName());
        System.out.println("\t\tLabel: " + tab.getLabel());
        System.out.println("\t\tURL: " + tab.getUrl());
        DescribeColor[] tabColors = tab.getColors();
        // Iterate through tab colors as needed
        DescribeIcon[] tabIcons = tab.getIcons();
        // Iterate through tab icons as needed
      }
  } catch (ConnectionException ce) {
    ce.printStackTrace();
  }
}
```

## Arguments

None.

## Response

[DescribeTab](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetabs-describetabsetresult-describetab.md)
