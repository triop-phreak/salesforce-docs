---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d7bd4749be516ee5dac15012ea2a626f8b5f0199b6e33ba3f3a7191783277e7
title: writeWeight(record)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/healthservice/reference-lightning-healthservice-writeweight.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-healthservice-writeweight.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88cb53de18e91042a96c9b5098982abe7a7084e1f71f99ad31d25753ea5eef15
products:
  - Salesforce Platform
---
# `writeWeight(record)`

Writes a body-weight record to the device’s health store. If needed, presents a permissions prompt to the user to request access to health data first, and then writes the record.

## Syntax

```javascript
import { getHealthService } from 'lightning/mobileCapabilities';
writeWeight(record: WeightRecord): Promise<void>
```

## Parameters

- `record`—(Required) A [`WeightRecord`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-healthservice-data-types.md) object that represents the weight measurement to write. Provide a `value` greater than 0 and a valid `unit`.

## Returns

- A resolved promise returns no object.

- A rejected promise returns a [`HealthServiceFailure`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-healthservice-data-types.md) object containing details about the error.

## Usage

This function writes a single weight record to the device’s health store.

```javascript
const record = {
  value: 80.5,
  unit: 'kg',
  startTime: Date.now(),
  endTime: null
};
myHealthService
  .writeWeight(record)
  .then(() => {
    console.log("Weight record saved.");
  })
  .catch((error) => {
    console.error("Error code: " + error.code);
    console.error("Error message: " + error.message);
  });
```

- When the record is written, the promise resolves with no value. Handle success in a `then` clause.
- If an error occurs, the error is returned via a rejected promise. Handle errors in a `catch` clause.
- If the user denies permission to write health data, the promise is rejected with a `HealthServiceFailure.code` value of `USER_DENIED_PERMISSION`.
- Permission to write health data is granted separately from permission to read it.

**See Also**

- [HealthService Example](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_healthservice_example.htm)
- [HealthService Data Types](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-healthservice-data-types.md)
- [`getWeight(options)`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-healthservice-getweight.md)