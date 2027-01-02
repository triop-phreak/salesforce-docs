---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2290666937aa0a00ca419eded63074d926bc91cafcbe2e13b5eff000900fec49
title: getWeight(options)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/healthservice/reference-lightning-healthservice-getweight.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-healthservice-getweight.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1c7530670c3302972620f847b2a54b8a371ff2b2e4ff793255c79b55f4becda
products:
  - Salesforce Platform
---
# `getWeight(options)`

Reads body-weight records from the device’s health store. If needed, presents a permissions prompt to the user to request access to health data first, and then returns the records that match the options you provide.

## Syntax

```javascript
import { getHealthService } from 'lightning/mobileCapabilities';
getWeight(options: GetWeightOptions|null): Promise<Array>
```

## Parameters

- `options`—A [`GetWeightOptions`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-healthservice-data-types.md) object to filter the records by time range, limit the number of records, and set the unit for the returned values. Pass `null` to use the defaults.

## Returns

- A Promise object that resolves as an array of [`WeightRecord`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-healthservice-data-types.md) objects. If no records match, the array is empty.

- A rejected promise returns a [`HealthServiceFailure`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-healthservice-data-types.md) object containing details about the error.

## Usage

This function reads weight records from the device’s health store and returns them as an array.

```javascript
const options = {
  startTime: null,
  endTime: null,
  limit: 10,
  preferredUnit: 'kg'
};
myHealthService
  .getWeight(options)
  .then((results) => {
    this.weightRecords = results;
  })
  .catch((error) => {
    this.weightRecords = [];
    console.error("Error code: " + error.code);
    console.error("Error message: " + error.message);
  });
```

- When records are read, the result is returned via a fulfilled promise. Handle successful results in a `then` clause.
- If an error occurs, the error is returned via a rejected promise. Handle errors in a `catch` clause.
- If the user denies permission to read health data, the promise is rejected with a `HealthServiceFailure.code` value of `USER_DENIED_PERMISSION`.
- The device’s health store records weight without a unit. HealthService converts the returned values to the unit that you set in `preferredUnit`. If you don’t set a unit, HealthService returns values in kilograms.

**See Also**

- [HealthService Example](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_healthservice_example.htm)
- [HealthService Data Types](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-healthservice-data-types.md)
- [`writeWeight(record)`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-healthservice-writeweight.md)