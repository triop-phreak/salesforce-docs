---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5808818a5ada188a8e843ff5495d3a6eb7c32a505a266429c4a56db91c3d4bed
title: describeTabs()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describetabs.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetabs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83db4d50bcb83e25620a43ecdbe9b02894276c8640271bccbf865af2fae2a208
products:
  - Salesforce Platform
---

# `describeTabs()`

Returns information about the Salesforce Classic standard and custom apps available to the logged-in user.

Returns information about the Salesforce Classic standard and custom apps available to the logged-in user, as listed in the Lightning Platform app menu at the top of the page. An app is a set of tabs that works as a unit to provide application functionality. For example, two of the standard Salesforce apps are “Sales” and “Service.”

## Syntax

```java
describeTabSetResult []  = connection.describeTabs();
```

## Usage

Use the [`describeTabs()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetabs.md) call to obtain information about the Salesforce Classic standard and custom apps to which the logged-in user has access. The `describeTabs()` call returns the minimum required metadata that can be used to render apps in another user interface. Typically this call is used by partner applications to render Salesforce data in another user interface.

For each app, the call returns the app name, the URL of the logo, whether it's the currently selected application for the user, and details about the tabs included in that app.

**important:** The [`describeTabs()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetabs.md) call returns information only about tabs that display in the Salesforce user interface for the logged-in user. If a user clicks the All Tabs (+) tab and hides some tabs from his Salesforce user interface, those user-hidden tabs aren't included in the set of tabs returned by `describeTabs()`.

Use the `describeAllTabs()` call to obtain information about all the tabs that are available to the logged-in user.

For each tab, the call returns the tab name, the primary [sObject](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#sobject) that's displayed on the tab, whether it's a custom tab, and the URL for viewing that tab. The “All Tabs” tab and Lightning page tabs aren't included in the list of tabs.

## Sample Code—Java

This sample calls `describeTabs()`, which returns an array of tab set results. Next, for each tab set result, which represents a Salesforce Classic app, it retrieves some of its properties and gets all the tabs for this app. It writes all retrieved properties to the console.



```codesegment
public void describeTabsSample() {
  try {
    // Describe tabs
    DescribeTabSetResult[] dtsrs = connection.describeTabs();
    System.out.println("There are " + dtsrs.length +
        " tab sets defined.");

    // For each tab set describe result, get some properties
    for (int i = 0; i < dtsrs.length; i++) {
      System.out.println("Tab Set " + (i + 1) + ":");
      DescribeTabSetResult dtsr = dtsrs[i];
      System.out.println("Label: " + dtsr.getLabel());
      System.out.println("\tLogo URL: " + dtsr.getLogoUrl());
      System.out.println("\tTab selected: " +
          dtsr.isSelected());

      // Describe the tabs for the tab set
      DescribeTab[] tabs = dtsr.getTabs();
      System.out.println("\tTabs defined: " + tabs.length);

      // Iterate through the returned tabs
      for (int j = 0; j < tabs.length; j++) {
        DescribeTab tab = tabs[j];
        System.out.println("\tTab " + (j + 1) + ":");
        System.out.println("\t\tName: " +
            tab.getSobjectName());
        System.out.println("\t\tLabel: " + tab.getLabel());
        System.out.println("\t\tURL: " + tab.getUrl());
        DescribeColor[] tabColors = tab.getColors();
        // Iterate through tab colors as needed
        DescribeIcon[] tabIcons = tab.getIcons();
        // Iterate through tab icons as needed
      }
    }
  } catch (ConnectionException ce) {
    ce.printStackTrace();
  }
}
```

## Sample Code—C

This sample calls `describeTabs()`, which returns an array of tab set results. Next, for each tab set result, which represents a Salesforce Classic app, it retrieves some of its properties and gets all the tabs for this app. It writes all retrieved properties to the console.



```codesegment
public void describeTabsSample() {
    try {
      // Describe tabs
      DescribeTabSetResult[] dtsrs = binding.describeTabs();
      Console.WriteLine("There are " + dtsrs.Length +
          " tab sets defined.");

      // For each tab set describe result, get some properties
      for (int i = 0; i < dtsrs.Length; i++) {
          Console.WriteLine("Tab Set " + (i + 1) + ":");
          DescribeTabSetResult dtsr = dtsrs[i];
          Console.WriteLine("Label: " + dtsr.label);
          Console.WriteLine("\tLogo URL: " + dtsr.logoUrl);
          Console.WriteLine("\tTab selected: " +
              dtsr.selected);

          // Describe the tabs for the tab set
          DescribeTab[] tabs = dtsr.tabs;
          Console.WriteLine("\tTabs defined: " + tabs.Length);

          // Iterate through the returned tabs
          for (int j = 0; j < tabs.Length; j++) {
              DescribeTab tab = tabs[j];
              Console.WriteLine("\tTab " + (j + 1) + ":");
              Console.WriteLine("\t\tName: " +
                  tab.sobjectName);
              Console.WriteLine("\t\tLabel: " + tab.label);
              Console.WriteLine("\t\tURL: " + tab.url);
              DescribeColor[] tabColors = tab.colors;
              // Iterate through tab colors as needed
              DescribeIcon[] tabIcons = tab.icons;
              // Iterate through tab icons as needed
          }
      }
    } catch (SoapException e) {
        Console.WriteLine("An unexpected error has occurred: " +
                    e.Message + "\n" + e.StackTrace);
    }
}
```

## Arguments

None.

## Response

[describeTabSetResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetabs-describetabsetresult.md), [DescribeTab](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetabs-describetabsetresult-describetab.md)

**See Also**

- [API Call Basics](https://developer.salesforce.com/docs/platform/api/guide/calls.md)
- [Using the Partner WSDL](https://developer.salesforce.com/docs/platform/api/partner/sforce-api-partner.md)
- [DescribeTab](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetabs-describetabsetresult-describetab.md)
- [DescribeTabSetResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetabs-describetabsetresult.md)
