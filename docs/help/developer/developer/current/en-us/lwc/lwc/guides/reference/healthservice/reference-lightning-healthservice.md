---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10a3f826a9e2681df04620352338e600c4ad0301b3ad3a3b32b1c3d88c55605e
title: HealthService API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/healthservice/reference-lightning-healthservice.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-healthservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d367cff46a133109b986e03ce7791d1111cd7b17f7574769be6f04dddc7e586
products:
  - Salesforce Platform
---
# HealthService API

Read and write body-weight records from a Lightning web component.

The **Syntax** sections in the following topics use TypeScript formatting. We use this formatting to make the API syntax easier to understand. For example, functions can be described by the function name, parameter name and type, and a return type like this.

```javascript
createRecord(recordInput: Record): Promise<Record>
```

Optional parameters are appended with `?` like `objectInfo?: ObjectInfo`. For more information, see the [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/functions.html).

**note:** [TypeScript support](https://developer.salesforce.com/docs/platform/lwc/guide/ts.html) is in developer preview. We're working on adding type definitions for components and modules in the `lightning` namespace.


For more information about how HealthService works, see [Access Health Data on a Mobile Device](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_healthservice.htm).