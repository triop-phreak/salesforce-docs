---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fea5750b80d38acacfe1222c810b01a091491b624081413a106b8bae6d2e36a
title: Features in Group and Professional Editions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/dev-package-features-pe-ge.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/dev-package-features-pe-ge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 497d96d7e34c8f01be4b02355586c895b711e397877d9be8ee29514dd179de70
products:
  - AppExchange
---

# Features in Group and Professional Editions

The easiest way to determine which features and objects are available in a particular edition is by reviewing the Edition Comparison Table. You can also look up which editions support a specific feature or object by searching the online help. It’s important that you check these resources before you start designing your app to make an informed decision on which editions to target. When you’re finished building your app, we recommend that you test it by installing your package in GE and PE test orgs to ensure that everything functions properly.

Review the [Edition Comparison Table](http://www.sfdcstatic.com/assets/pdf/datasheets/DS_SalesCloud_EdCompare.pdf).

The following table shows the key differences between GE and PE.

|Feature|Group Edition|Professional Edition|
|-------|-------------|--------------------|
|Assets|No|Yes|
|Campaigns|No|Yes|
|Contracts|No|Yes (with the Sales Cloud)|
|Forecasts|No|Yes (no Opportunity Splits or Custom Field forecasts)|
|Ideas|No|Yes|
|Products|No|Yes|
|Solutions|No|Yes|
|Record types|No|Yes|
|Permission sets|Yes|Yes|
|Custom profiles|No|Yes|
|Custom report types|No|Yes|
|Workflow and approvals|No|No (See note.)|
|Apex code|See note.|See note.|
|Sharing rules|No|Yes (for some features)|
|API|See note.|See note.|
|Sites|No|No|

**note:** -   All listed features are available in DE.
-   As a partner, workflows within your application run in a Professional Edition org. However, customers can’t create their own workflows. They must purchase the feature directly from Salesforce.
-   A client ID allows your app to use the API for integration to composite apps. For more information, see [Using Apex in Group and Professional Editions](https://developer.salesforce.com/docs/platform/isvforce/guide/dev-packages-apex-ge-pe.md) and [API Access in Group and Professional Editions](https://developer.salesforce.com/docs/platform/isvforce/guide/dev-packages-api-access.md).

