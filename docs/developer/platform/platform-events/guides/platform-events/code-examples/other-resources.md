---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd0944d0b1cd7900641bb54e12092fcdf6865ca4eb644d3e334390b82442c28e
title: Platform Event Samples
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/code-examples/other-resources.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/other-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5cacadb72ffdd61dea3c71a9fed72db9e227c85cbcdffedc37209f3822ace77b
products:
  - Salesforce Platform
---

# Platform Event Samples

Check out a sample that covers common business scenarios and uses platform events along with other Lightning Platform features.

## Sample App: The E-Bikes App and the Pub/Sub API Demo

E-Bikes is a fictitious electric bicycle manufacturer. E-Bikes manages its products and reseller orders with the E-Bikes app, which offers a rich user experience. Another app, the E-Bikes Manufacturing app, receives orders sent from the E-Bikes app. The E-Bikes Manufacturing app is a Node app that uses Pub/Sub API to subscribe to Order__ChangeEvent, the change event that is generated for orders, when a reseller order is placed in the E-Bikes app. After the manufacturer receives the change event and approves the order, the manufacturing app publishes a platform event, Manufacturing_Event__e, back to Salesforce.

The Pub/Sub API demo represents the E-Bikes Manufacturing app and is built using the Lightning Web Runtime. The demo is an add-on to the E-Bikes sample app. The E-Bikes sample app uses Lightning Web Components and integrates with Salesforce Experiences.

Install the E-Bikes app from the [ebikes-lwc](https://github.com/trailheadapps/ebikes-lwc) GitHub repository. After you install the E-Bikes app, install the Pub/Sub API demo from the [ebikes-manufacturing](https://github.com/trailheadapps/ebikes-manufacturing) GitHub repository.

