---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67dd01b6bad5c9bb8dff9fcdba0befdf57380c71cb48d0fc54599b28b60a94d4
title: Check LMO-to-Subscriber Values in Your Code
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/fma/pd-fma-check-lmo-to-subscriber-values.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/pd-fma-check-lmo-to-subscriber-values.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b53217dcf08371b3dbf83c6b3b991ae71a648d986842bf97c373601fdf3ca80e
products:
  - AppExchange
---

# Check LMO-to-Subscriber Values in Your Code

You can reference feature parameters in your code, just like you’d reference any other custom object.

Use these Apex methods with LMO-to-subscriber feature parameters to check values in your subscriber’s org.

- `System.FeatureManagement.checkPackageBooleanValue('YourBooleanFeatureParameter');`
- `System.FeatureManagement.checkPackageDateValue('YourDateFeatureParameter');`
- `System.FeatureManagement.checkPackageIntegerValue('YourIntegerFeatureParameter');`
