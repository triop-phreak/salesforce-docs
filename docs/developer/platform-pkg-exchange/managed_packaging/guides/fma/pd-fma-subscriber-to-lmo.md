---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bf31c9392ff5e6ec533991bbc9aadbf8e5c6e4aeeac88ddf42784af4614d621
title: Track Preferences and Activation Metrics with Subscriber-to-LMO Feature Parameters
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/fma/pd-fma-subscriber-to-lmo.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/pd-fma-subscriber-to-lmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3618651f71f91b7b0f24f441ea81a2ee690d1eac4e7acbe0f6bdc60171e64555
products:
  - AppExchange
---

# Track Preferences and Activation Metrics with Subscriber-to-LMO Feature Parameters

Use subscriber-to-LMO feature parameters to track feature activation in your subscriber’s org. Parameter values are assigned on the subscriber’s end and then sent to your LMO. To collect the values, update the feature parameters in your subscriber’s org using Apex code. Check with your legal team before obtaining activation metrics from your customers. Use activation metrics to collect only aggregated data regarding feature activation.

- `System.FeatureManagement.setPackageBooleanValue('YourBooleanFeatureParameter', booleanValue);`
- `System.FeatureManagement.setPackageDateValue('YourDateFeatureParameter', datetimeValue);`
- `System.FeatureManagement.setPackageIntegerValue('YourIntegerFeatureParameter', integerValue);`

**note:** The Value\_\_c field on subscriber-to-LMO feature parameters is editable in your LMO. But don’t change it. The changes don’t propagate to your subscriber’s org, so your values will be out of sync.

You can view the value of a subscriber-to-LMO feature parameter from the [Subscriber Support Console](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/lma_subscriber_support_overview.htm).
