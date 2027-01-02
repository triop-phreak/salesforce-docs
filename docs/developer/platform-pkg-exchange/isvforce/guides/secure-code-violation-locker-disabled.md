---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cdecd1ae73c12c6e35549189cd11ae559aac8f86b3e655f3d4546e3c3fffd605
title: Lightning LockerService Disabled
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-violation-locker-disabled.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-violation-locker-disabled.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 299038730a58792909e1b22c06ee9217d337d06d8902084e77d50da228f656ba
products:
  - AppExchange
---

# Lightning LockerService Disabled

Lightning LockerService is a critical security feature for Lightning code. It provides component isolation that allows code from many sources to execute and interact using safe, standard APIs and event mechanisms. Enable Lightning Locker for AgentExchange packages that contain Lightning components or applications.

Lightning LockerService is enabled for all custom Lightning web components. The service was activated for customers in the Summer ’17 release. Lightning LockerService isn’t enforced for components that use API version 39.0 and lower, which covers any component created before Summer ’17. When a component is set to at least API version 40.0, it’s enabled. New AgentExchange security reviews and periodic re-reviews require components to be version 40.0 or higher so that Locker is enabled.

## Metadata Example

In this component’s `<AuraDefinitionBundle>` metadata, the `<apiVersion>` field sets the API version to 39.0. LockerService is disabled for components that use API version 39.0 and lower.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<AuraDefinitionBundle xmlns="http://soap.sforce.com/2006/04/metadata">
     <apiVersion>39.0</apiVersion>
     <description>My Component</description>
</AuraDefinitionBundle>
```

In this component’s revised `<AuraDefinitionBundle>` metadata, the `<apiVersion>` field sets the API version to 40.0. LockerService is enforced for components that use API version 40.0 and higher.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<AuraDefinitionBundle xmlns="http://soap.sforce.com/2006/04/metadata">
     <apiVersion>40.0</apiVersion>
     <description>My Component</description>
</AuraDefinitionBundle>
```

For more information, read the [Summer 2017 Release Notes](https://releasenotes.docs.salesforce.com/en-us/summer17/release-notes/rn_lightning_lockerservice.htm) and [Security with Lightning Locker](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/security_locker_service) in the Lightning Web Components Developer Guide.

