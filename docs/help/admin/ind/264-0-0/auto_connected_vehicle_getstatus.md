---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ef4bc922c537187aa3d26486229d0c52e7f33b5ec1593385ca703eae6a3b2d5
title: Real-Time Telemetry for Vehicles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_connected_vehicle_getstatus.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_connected_vehicle_getstatus.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e494921f4596036a9fd6d974411d17b48545c58a7d7e8b3626ec5085a510ce9
description: Get the telematics metrics of a vehicle, such as odometer reading, fuel level, or ignition status in real time, and digitally represent the current state of a vehicle in your org. Based on the current health of a vehicle, customer service representatives can proactively engage with customers or trigger downstream business processes. To show your customer service representatives the current status of a vehicle, add the Vehicle Status Panel flexcard to the Vehicle record page. Work with your integration team to decide the type of telemetry metrics you want to display for each vehicle. Configure integration definitions and Omnistudio components to get the values from an external telematics system. Extend the configuration to show additional metrics or modify the display type of metrics.
products:
  - Automotive
release: "264"
---
# Real-Time Telemetry for Vehicles

Get the telematics metrics of a vehicle, such as odometer reading, fuel level, or ignition status in real time, and digitally represent the current state of a vehicle in your org. Based on the current health of a vehicle, customer service representatives can proactively engage with customers or trigger downstream business processes. To show your customer service representatives the current status of a vehicle, add the Vehicle Status Panel flexcard to the Vehicle record page. Work with your integration team to decide the type of telemetry metrics you want to display for each vehicle. Configure integration definitions and Omnistudio components to get the values from an external telematics system. Extend the configuration to show additional metrics or modify the display type of metrics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

- **[Omnistudio Components For Vehicle Status](https://help.salesforce.com/s/articleView?id=ind.auto_getstatus_omnistudio_components.htm&release=264.0.0&type=5)**  
    The Vehicle Status Panel uses multiple Omnistudio components that help users view telemetry metrics in real time on a Vehicle record.
- **[Set Up Real-Time Status Check of Vehicles](https://help.salesforce.com/s/articleView?id=ind.auto_getstatus_configure.htm&release=264.0.0&type=5)**  
    Configure real-time telemetry for vehicles. You can get the status of a vehicle in real time via an external integration to the telematics system. On a Vehicle record page, add Flexcards that show vehicle health and performance metrics such as tire pressure, engine temperature, and airflow rate. Or use the Flexcard to represent the digital state of a physical vehicle by tracking metrics such as the battery charge level, latitude, longitude, ignition status, and air conditioner status.