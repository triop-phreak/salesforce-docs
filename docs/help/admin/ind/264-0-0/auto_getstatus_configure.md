---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1aabc941c22fd3bcbd0650b623421aa3b34a9d9bb454382179c6b1a022fe0326
title: Set Up Real-Time Status Check of Vehicles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_getstatus_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_getstatus_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b7e3c8d692b339c67d26bf5ac51dd600e7fe50ab8a2703a8fd72a2b17f6c153
description: Configure real-time telemetry for vehicles. You can get the status of a vehicle in real time via an external integration to the telematics system. On a Vehicle record page, add Flexcards that show vehicle health and performance metrics such as tire pressure, engine temperature, and airflow rate. Or use the Flexcard to represent the digital state of a physical vehicle by tracking metrics such as the battery charge level, latitude, longitude, ignition status, and air conditioner status.
products:
  - Automotive
release: "264"
---
# Set Up Real-Time Status Check of Vehicles

Configure real-time telemetry for vehicles. You can get the status of a vehicle in real time via an external integration to the telematics system. On a Vehicle record page, add Flexcards that show vehicle health and performance metrics such as tire pressure, engine temperature, and airflow rate. Or use the Flexcard to represent the digital state of a physical vehicle by tracking metrics such as the battery charge level, latitude, longitude, ignition status, and air conditioner status.

1. **[Create a Named Credential To Get Vehicle Status](https://help.salesforce.com/s/articleView?id=ind.auto_getstatuscreate_a_named_credential_to_get_vehicle_status.htm&release=264.0.0&type=5)**  
    Turn on Automotive Cloud Integrations and use the predefined app and its named credential to connect your external telematics system to Salesforce. Use the app to get vehicle metrics and status in real time from the telematics provider via MuleSoft.
2. **[Create an Integration Definition To Get Vehicle Status](https://help.salesforce.com/s/articleView?id=ind.auto_getstatuscreate_an_integration_definition_to_get_vehicle_status.htm&release=264.0.0&type=5)**  
    Create an integration definition by using a predefined Apex class to connect Automotive Cloud with an external telematics system via MuleSoft, and show real-time vehicle metrics to users. You can use this integration definition, or create your own. Depending on your choice of telematics provider and integration layer, you can create an integration definition with the required attributes.
3. **[Clone and Activate Flexcards to Get Vehicle Status](https://help.salesforce.com/s/articleView?id=ind.auto_getstatusclone_the_flexcards_to_get_vehicle_status.htm&release=264.0.0&type=5)**  
    Clone the predefined Flexcards and activate the new cards before you show vehicle status and metrics on the Vehicle Status Panel.
4. **[Configure Flexcard on Vehicle Page to Get Real-Time Status and Diagnostics](https://help.salesforce.com/s/articleView?id=ind.auto_getstatusconfigure_flexcard_on_vehicle_page_to_get_status.htm&release=264.0.0&type=5)**  
    Add the ConnectedServicesVehicleStatusParentCard Flexcard to a Vehicle record page. The Flexcard shows key metrics of a vehicle’s real-time state as shared by the telematics provider. Users can also refresh the data on demand right from the Flexcard.
5. **[Show Additional Vehicle Health Metrics on a Flexcard](https://help.salesforce.com/s/articleView?id=ind.auto_getstatusshow_additional_vehicle_health_metrics_on_status_flexcard.htm&release=264.0.0&type=5)**  
    The ConnectedServicesVehicleStatusParentCard Flexcard can show up to five metrics on a Vehicle record page but you can customize the Flexcard to show additional metrics.