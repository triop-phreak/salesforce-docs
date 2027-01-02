---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70f982c476480f64555f2925ee6b8c53488a0fc7f680f56c0dd51973a5165e15
title: GeofencingService Example
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/geofencingservice/use-geofencingservice-example.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-geofencingservice-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6e4db20545c74c1d5597646e3acac1a38218a18f87cfc9a9a253faa59b44770
products:
  - Mobile App
---

# GeofencingService Example

Here’s a basic example of a Lightning web component that uses GeofencingService to monitor when a user arrives at or departs from a geographic region.

Here’s a basic example of a Lightning web component that uses GeofencingService to monitor and determine when a user arrives or departs a geographic region.

```html
<template>
  <lightning-card title="Geofencing Service" icon-name="custom:custom14">
    <div class="slds-var-m-around_medium">
      <p><lightning-formatted-text value="{geofencingResults}"></lightning-formatted-text></p>
      <div class="slds-var-m-around_medium">
        <p>Create an entry and exit geofence at the Salesforce Tower:</p>
        <lightning-button
          variant="brand"
          label="Add Geofences"
          title="Add Geofences to SF Tower"
          onclick="{addGeofence}"
          class="slds-var-m-around_x-small"
          disabled="{geofencingServiceDisabled}"
        >
        </lightning-button>
      </div>
      <div class="slds-var-m-around_medium">
        <p>
          <lightning-formatted-text value="{geofencingAddedResults}"></lightning-formatted-text>
        </p>
      </div>
    </div>
    <div class="slds-var-m-around_medium">
      <div class="slds-var-m-around_medium">
        <p>Remove all active geofences:</p>
        <lightning-button
          variant="brand"
          label="Remove All Geofences"
          title="Remove all geofences"
          onclick="{removeGeofences}"
          class="slds-var-m-around_x-small"
          disabled="{geofencingServiceDisabled}"
        >
        </lightning-button>
      </div>
      <div class="slds-var-m-around_medium">
        <p>
          <lightning-formatted-text value="{removeGeofencesResults}"></lightning-formatted-text>
        </p>
      </div>
    </div>
    <div class="slds-var-m-around_medium">
      <div class="slds-var-m-around_medium">
        <p>Get list of all active geofences:</p>
        <lightning-button
          variant="brand"
          label="Get Active Geofences"
          title="Get active geofences"
          onclick="{getActiveGeofences}"
          class="slds-var-m-around_x-small"
          disabled="{geofencingServiceDisabled}"
        >
        </lightning-button>
      </div>
      <div class="slds-var-m-around_medium">
        <p>
          <lightning-formatted-text value="{activeGeofencesResults}"></lightning-formatted-text>
        </p>
        <ul class="slds-var-m-around_medium">
          <template for:each="{activeGeofences}" for:item="geofence">
            <li key="{geofence}">{geofence}</li>
          </template>
        </ul>
      </div>
    </div>
  </lightning-card>
</template>
```

The component’s JavaScript file imports `getGeofencingService()` and uses it to get a GeofencingService instance. When the component is initialized, it tests whether GeofencingService is available and disables the buttons if it isn’t. Each button’s handler calls the corresponding GeofencingService function and displays the outcome in the template. This example monitors an entry geofence and an exit geofence at the Salesforce Tower.

```javascript
// geofencingServiceExample.js
import { LightningElement } from "lwc";
import { getGeofencingService } from "lightning/mobileCapabilities";

export default class GeofencingServiceExample extends LightningElement {
  // Internal component state
  myGeofencingService;
  geofencingServiceDisabled = false;
  geofencingResults;
  geofencingAddedResults;
  removeGeofencesResults;
  activeGeofencesResults;
  activeGeofences = [];

  // Define an entry and an exit geofence at the Salesforce Tower
  sftowerEntry = {
    latitude: 37.7899,
    longitude: -122.3969,
    radius: 50,
    notifyOnEntry: true,
    notifyOnExit: false,
    message: "Welcome to Salesforce Tower",
    triggerOnce: false,
  };
  sftowerExit = {
    latitude: 37.7899,
    longitude: -122.3969,
    radius: 50,
    notifyOnEntry: false,
    notifyOnExit: true,
    message: "Thanks for visiting Salesforce Tower",
    triggerOnce: false,
  };

  // When the component is initialized, detect whether GeofencingService is available
  connectedCallback() {
    this.myGeofencingService = getGeofencingService();
    if (this.myGeofencingService == null || !this.myGeofencingService.isAvailable()) {
      // GeofencingService isn't available, so disable the buttons
      this.geofencingServiceDisabled = true;
      this.geofencingResults =
        "GeofencingService is not available. Try again from the Salesforce app on a mobile device.";
    } else {
      this.geofencingResults = "GeofencingService is available.";
    }
  }

  // Start monitoring the entry and exit geofences at the Salesforce Tower
  addGeofence() {
    if (this.myGeofencingService != null && this.myGeofencingService.isAvailable()) {
      Promise.all([
        this.myGeofencingService.startMonitoringGeofence(this.sftowerEntry),
        this.myGeofencingService.startMonitoringGeofence(this.sftowerExit),
      ])
        .then((ids) => {
          this.geofencingAddedResults = `Geofences added with IDs: ${ids.join(", ")}`;
        })
        .catch((error) => {
          this.geofencingAddedResults = `Error: ${JSON.stringify(error)}`;
        });
    }
  }

  // Stop monitoring and remove all active geofences
  removeGeofences() {
    if (this.myGeofencingService != null && this.myGeofencingService.isAvailable()) {
      this.myGeofencingService
        .stopMonitoringAllGeofences()
        .then(() => {
          this.removeGeofencesResults = "All geofences removed.";
          this.activeGeofences = [];
        })
        .catch((error) => {
          this.removeGeofencesResults = `Error: ${JSON.stringify(error)}`;
        });
    }
  }

  // Get the IDs of all active geofences
  getActiveGeofences() {
    if (this.myGeofencingService != null && this.myGeofencingService.isAvailable()) {
      this.myGeofencingService
        .getMonitoredGeofences()
        .then((results) => {
          this.activeGeofences = JSON.parse(JSON.stringify(results));
          this.activeGeofencesResults = `Number of active geofences: ${this.activeGeofences.length}`;
        })
        .catch((error) => {
          this.activeGeofencesResults = `Error: ${JSON.stringify(error)}`;
        });
    }
  }
}
```

**See Also**

- [Use the GeofencingService API](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-geofencingservice-in-a-lightning-component.md)
