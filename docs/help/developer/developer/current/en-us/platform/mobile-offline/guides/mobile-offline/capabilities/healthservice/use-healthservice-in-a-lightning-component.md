---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9af84d46ad9866fffbc2db2413ab4462aa70aaa4c40b367235896aede55fe82e
title: Use the HealthService API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/healthservice/use-healthservice-in-a-lightning-component.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-healthservice-in-a-lightning-component.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0bec0e932c94ba0b253b2e4cdadbc165afb4eec9524beb570bec728a08dbb8c
products:
  - Mobile App
---

# Use the HealthService API

To develop a Lightning web component with health data features, use the HealthService API to read and write body-weight records on the device.

1.  Import HealthService into your component definition to make the HealthService API functions available to your code.
2.  Test to make sure HealthService is available before you call health data functions.
3.  Use the `getWeight()` and `writeWeight()` functions to read and write weight records.

## Add HealthService to a Lightning Web Component

In your component’s JavaScript file, import HealthService using the standard JavaScript `import` statement. Specifically, import the [`getHealthService()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-healthservice-factory.html) factory function from the `lightning/mobileCapabilities` module, like so:

```javascript
import { getHealthService } from "lightning/mobileCapabilities";
```

After it’s imported into your component, use the factory function to get an instance of HealthService. With your HealthService instance, use the utility functions and constants to verify availability. Then use the health data functions to read and write weight records on the device.

## Test HealthService Availability

HealthService depends on physical device hardware and platform features. A component that uses HealthService renders without errors on a desktop computer or in a mobile browser, but health data functions fail. To avoid these errors, test if HealthService functionality is available before you use it.

```javascript
handleGetWeightClick(event) {
    const myHealthService = getHealthService();
    if(myHealthService.isAvailable()) {
        // Perform health data operations
    }
    else {
        // HealthService not available, or consuming app hasn't implemented it
        // Not running on a device with a health store, etc.
        // Handle with message, error, beep, and so on
    }
}
```

## Read Weight Records from the Device

It’s straightforward to read weight history using HealthService.

1.  Read weight records with `getWeight()`, passing a `GetWeightOptions` object to filter by time range and limit the number of records.
2.  Process the results, which are returned as an array of `WeightRecord` objects.

For example:

```javascript
// Read weight records, and then process them
const options = {
  startTime: null, // null = no lower bound
  endTime: null, // null = now
  limit: 10, // return at most 10 records
  preferredUnit: "kg", // return values in kilograms
};
myHealthService
  .getWeight(options)
  .then((results) => {
    // Do something with the weight data
    this.weightRecords = results;
    console.log(results);
  })
  .catch((error) => {
    // Handle permission or read errors here
    this.weightRecords = [];
    console.error("Error code: " + error.code);
    console.error("Error message: " + error.message);
  });
```

See [`getWeight(options)`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-healthservice-getweight.html) for more details about how to handle weight data and errors.

## Write a Weight Record to the Device

To save a weight measurement to the device’s health store, construct a valid `WeightRecord` object and pass it to the `writeWeight()` function.

1.  Create a `WeightRecord` object in your JavaScript code with the weight value, unit, and time. This data often comes from a Salesforce record.
2.  Call `writeWeight()`, passing the `WeightRecord` object.
3.  Handle the result to confirm that the write succeeded, or handle the error.

For example:

```javascript
// First, create a weight record from your source data
const record = {
  value: 80.5,
  unit: "kg",
  startTime: Date.now(), // epoch milliseconds
  endTime: null,
};
// Now, write the record to the device
myHealthService
  .writeWeight(record)
  .then(() => {
    // The weight record was successfully written
    console.log("Weight record saved.");
  })
  .catch((error) => {
    // Handle errors here, such as the user denying permission or a failure to write
    console.error("Error code: " + error.code);
    console.error("Error message: " + error.message);
  });
```

See [`writeWeight(record)`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-healthservice-writeweight.html) for full details about the `WeightRecord` object structure.

**See Also**

- [_Lightning Web Components Developer Guide:_ HealthService API](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-healthservice.html)
- [HealthService Example](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-healthservice-example.md)
