---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32ded695b099d80dd3e105b53c37a1c3e82cb7883d42ac236a846c567b5376af
title: Check LMO-to-Subscriber Values in Your Code
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/fma/fma-check-lmo-to-subscriber-values.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/fma-check-lmo-to-subscriber-values.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5778490d5f4886b2067e3f192bc78e5fcc301f2578d0dbc184752861f3a8105a
products:
  - AppExchange
---

# Check LMO-to-Subscriber Values in Your Code

You can reference feature parameters in your code, just like you’d reference any other custom object.

Use these Apex methods with LMO-to-subscriber feature parameters to check values in your subscriber’s org.

- `System.FeatureManagement.checkPackageBooleanValue('YourBooleanFeatureParameter');`
- `System.FeatureManagement.checkPackageDateValue('YourDateFeatureParameter');`
- `System.FeatureManagement.checkPackageIntegerValue('YourIntegerFeatureParameter');`

**See Also**

- [_Apex Reference Guide_: FeatureManagement Class](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_class_System_FeatureManagement.htm)
