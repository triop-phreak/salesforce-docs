---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f17e13889114b57a615a6a4e818e45366dbb2790f05284e437d3958aff005051
title: Classes and Casting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/classes/apex-classes-casting.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-casting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88ead6921bb15a5b490665f812c3e9189ec8e7d4baa6ce3115486a9a3dcdde2d
products:
  - Salesforce Platform
---

# Classes and Casting

In general, all type information is available at run time. This means that Apex enables _casting_, that is, a data type of one class can be assigned to a data type of another class, but only if one class is a subclass of the other class. Use casting when you want to convert an object from one data type to another.

In the following example, `CustomReport` extends the class `Report`. Therefore, it is a subclass of that class. This means that you can use casting to assign objects with the parent data type (`Report`) to the objects of the subclass data type (`CustomReport`).



```apex
public virtual with sharing class Report {
}
```



```apex
public with sharing class CustomReport extends Report {
}
```

In the following code segment, a custom report object is first added to a list of report objects. Then the custom report object is returned as a report object, which is then cast back into a custom report object.



```apex
...
  // Create a list of report objects
  Report[] Reports = new Report[5];

  // Create a custom report object
  CustomReport a = new CustomReport();

  // Because the custom report is a sub class of the Report class,
  // you can add the custom report object a to the list of report objects
  Reports.add(a);

  // The following is not legal:
  // CustomReport c = Reports.get(0);
  // because the compiler does not know that what you are
  // returning is a custom report.

  // You must use cast to tell it that you know what
  // type you are returning. Instead, get the first item in the list
  // by casting it back to a custom report object
  CustomReport c = (CustomReport) Reports.get(0);
...
```

![A flowchart of the Apex casting process](https://developer.salesforce.com/media/apex-dev/casting.jpg)

Casting Example

In addition, an interface type can be cast to a sub-interface or a class type that implements that interface.

**tip:** To verify if a class is a specific type of class, use the `instanceOf` keyword. For more information, see [Using the `instanceof` Keyword](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-instanceof.md).

- [Classes and Collections](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-collections.md)

- [Collection Casting](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-casting-collections.md)
