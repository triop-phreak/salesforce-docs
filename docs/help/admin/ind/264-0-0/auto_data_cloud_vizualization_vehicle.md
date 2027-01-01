---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cae267ec17c5f69f6175268b3b99c24cb58b95b8c70c8fe4bce4294b0475cf9
title: Data Cloud Metrics and Insights Visualization on Vehicle Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_data_cloud_vizualization_vehicle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_data_cloud_vizualization_vehicle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6f8d684c7fcc9e8099d9562b6e7145d59c8c7a3ea1df8477ab1e0b7837cb5e9
description: Add Data Cloud visualization flexcards to the Asset record page so that users can view metrics and insights from Data Cloud directly in the Automotive app. The VehicleCalculatedInsightsVehiclePageParentCard flexcard shows the latest values for calculated insights as synced from Data Cloud. The VehicleDataModelObjectsParent flexcard shows data from the Vehicle Telematics Event data model object. Sales and service managers can use the metrics on these flexcards to identify potential issues, optimize vehicle performance, and improve driver assistance.
products:
  - Automotive
release: "264"
---
# Data Cloud Metrics and Insights Visualization on Vehicle Records

Add Data Cloud visualization flexcards to the Asset record page so that users can view metrics and insights from Data Cloud directly in the Automotive app. The VehicleCalculatedInsightsVehiclePageParentCard flexcard shows the latest values for calculated insights as synced from Data Cloud. The VehicleDataModelObjectsParent flexcard shows data from the Vehicle Telematics Event data model object. Sales and service managers can use the metrics on these flexcards to identify potential issues, optimize vehicle performance, and improve driver assistance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Visualizations from Calculated Insights

The VehicleCalculatedInsightsVehiclePageParentCard flexcard shows critical metrics for vehicle revenue and cases based on the data from the calculated insights that come with the Automotive data kit.

The VehicleCalculatedInsightsVehiclePageParentCard flexcard shows these calculated insights.

 
| Calculated Insight | Learn More |
| --- | --- |
| Vehicle Lifetime Value | [Calculated Insight: Vehicle Lifetime Value](https://help.salesforce.com/s/articleView?id=ind.auto_ci_vehicle_sales.htm&release=264.0.0&type=5 "The Vehicle Lifetime Value calculated insight aggregates the lifetime revenue generated from all sales and service activities for a specific vehicle. The lifetime value of a vehicle includes the sales and service activities of the original equipment manufacturer and the dealerships.") |
| Direct Sales Revenue | [Calculated Insight: Vehicle Revenue From Direct Sales](https://help.salesforce.com/s/articleView?id=ind.auto_cicalculated_insight_vehicle_revenue_from_direct_sales.htm&release=264.0.0&type=5 "The Vehicle Revenue From Direct Sales calculated insight aggregates the lifetime revenue generated for a specific vehicle by the original equipment manufacturer. The vehicle revenue from direct sales considers the sales orders for a specific vehicle.") |
| Dealer Sales Revenue | [Calculated Insight: Vehicle Revenue From Dealer Sales](https://help.salesforce.com/s/articleView?id=ind.auto_cicalculated_insight_vehicle_revenue_from_dealer_sales.htm&release=264.0.0&type=5 "The Vehicle Revenue From Dealer Sales calculated insight aggregates the lifetime revenue generated for a specific vehicle by all dealerships. The vehicle revenue from dealer sales considers the approved claim amount for all dealers who sold and resold a specific vehicle.") |
| Parts Sales Revenue | [Calculated Insight: Vehicle Revenue From Parts Sales](https://help.salesforce.com/s/articleView?id=ind.auto_cicalculated_insight_vehicle_revenue_from_parts_sales.htm&release=264.0.0&type=5 "The Vehicle Revenue From Parts Sales calculated insight aggregates the lifetime revenue generated from the sale of parts and accessories for a specific vehicle. The vehicle revenue from parts sales considers the spare parts and accessories sold by the original equipment manufacturer and the dealerships.") |
| Total Cases | [Calculated Insight: Count Of Total Cases By Vehicle](https://help.salesforce.com/s/articleView?id=ind.auto_cicalculated_insight_count_of_total_cases_by_vehicle.htm&release=264.0.0&type=5 "The Count Of Total Cases By Vehicle calculated insight aggregates the number of customer cases for a specific vehicle, and groups the cases by year, quarter, and month. The insight considers cases in all statuses and provides an overall understanding of customer satisfaction.") |
| Open Cases | [Calculated Insight: Count Of Open Cases By Vehicle](https://help.salesforce.com/s/articleView?id=ind.auto_cicalculated_insight_count_of_open_cases_by_vehicle.htm&release=264.0.0&type=5 "The Count Of Open Cases By Vehicle calculated insight aggregates the number of open customer cases for a specific vehicle and groups them by year, quarter, and month. The insight considers unresolved cases and provides an understanding of customer case resolution.") |

## Visualizations from Data Model Object

The VehicleDataModelObjectsParent flexcard shows key metrics and a line chart based on the vehicle telematics data stored in the Vehicle Telematics Event data model object in Data Cloud. Add the FlexCard component to the Vehicle record page, and select the VehicleDataModelObjectsParent flexcard.

The VehicleDataModelObjectsParent flexcard shows these metrics of the vehicle during the specified duration.

 
| Metric | Description |
| --- | --- |
| Ignition Status | The latest ignition status. |
| Odometer Reading | The highest odometer reading. |
| Speed | The maximum speed. |
| Acceleration | The maximum acceleration. |
| Latitude | The latest latitude. |
| Longitude | The latest longitude. |
| Engine Revolutions Per Minute | The maximum revolutions per minute of the engine. |
| Cruise Control Status | The latest cruise control status. |

The VehicleDataModelObjectsParent flexcard also shows a line chart that traces the speed of the vehicle over time.

All metrics including the line chart are set for a default duration of 7 days. Sales and service managers can filter the data on the card for different durations.