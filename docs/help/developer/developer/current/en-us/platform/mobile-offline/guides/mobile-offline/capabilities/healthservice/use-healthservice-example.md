---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d6538a90d89e47aae436b290213a5582f55607e9c8fe2bbeef210a5908468c9
title: HealthService Example
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/healthservice/use-healthservice-example.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-healthservice-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51df947ce99c1c6674251804325f7c4c9d3354168bbb6da2e711bbc3c94b6d72
products:
  - Mobile App
---

# HealthService Example

Here’s a minimal but complete example of a Lightning web component that uses HealthService to write a weight record to the device and read the weight history back again.

The component’s HTML template is minimal, with a button to write a weight record, a button to read weight history, and a place to display results.

```html
<!-- healthServiceExample.html -->
<template>
  <lightning-card title="HealthService Example" icon-name="custom:custom14">
    <div class="slds-var-m-around_medium">
      <lightning-button
        variant="brand"
        label="Write Weight"
        onclick="{handleWriteWeight}"
        class="slds-var-m-right_x-small"
      ></lightning-button>
      <lightning-button label="Get Weight History" onclick="{handleGetWeight}"></lightning-button>
    </div>

    <!-- After weight records are read, they're displayed here -->
    <div class="slds-var-m-around_medium">
      <p><b>Weight History</b></p>
      <ul class="slds-var-m-around_medium">
        <template for:each="{weightRecords}" for:item="record">
          <li key="{record.startTime}">{record.value} {record.unit}</li>
        </template>
      </ul>
      <p><lightning-formatted-text value="{status}"></lightning-formatted-text></p>
    </div>
  </lightning-card>
</template>
```

Note the use of the `for:each` directive and nested `template` tag to iterate through the list of weight records.

This example writes a sample weight record to the device, and then reads the weight history back and displays it. In a real component, the weight value comes from a Salesforce record or user input.

```javascript
// healthServiceExample.js
import { LightningElement } from "lwc";
import { getHealthService } from "lightning/mobileCapabilities";

export default class HealthServiceExample extends LightningElement {
  // Component state: result status, and weight records
  status = "No health data read yet.";
  weightRecords = [];

  handleWriteWeight() {
    const myHealthService = getHealthService();

    // Make sure HealthService is available before trying to write health data
    if (myHealthService.isAvailable()) {
      const record = {
        value: 80.5,
        unit: "kg",
        startTime: Date.now(),
        endTime: null,
      };

      myHealthService
        .writeWeight(record)
        .then(() => {
          this.status = "Weight record saved to device.";
        })
        .catch((error) => {
          // Handle permission or write errors here
          this.status = "Error code: " + error.code + "\n\nError message: " + error.message;
          console.error(this.status);
        });
    } else {
      // HealthService isn't available
      // Are you running in a supported mobile app?
      this.status = "HealthService API isn't available.";
    }
  }

  handleGetWeight() {
    const myHealthService = getHealthService();

    // Make sure HealthService is available before trying to read health data
    if (myHealthService.isAvailable()) {
      const options = {
        startTime: null,
        endTime: null,
        limit: 10,
        preferredUnit: "kg",
      };

      myHealthService
        .getWeight(options)
        .then((results) => {
          this.weightRecords = results;
          this.status = "Number of records read: " + results.length;
        })
        .catch((error) => {
          // Handle permission or read errors here
          this.weightRecords = [];
          this.status = "Error code: " + error.code + "\n\nError message: " + error.message;
          console.error(this.status);
        });
    } else {
      // HealthService isn't available
      this.status = "HealthService API isn't available.";
    }
  }
}
```

**See Also**

- [Use the HealthService API](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-healthservice-in-a-lightning-component.md)
