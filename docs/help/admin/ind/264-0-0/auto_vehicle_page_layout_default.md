---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14891dd1401428a08dd90fa83e32f63b52f9c66ce4fc0e7a495da62c0e0a1bea
title: Default Page Layout for Vehicle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_vehicle_page_layout_default.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_vehicle_page_layout_default.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03473627242160d41d9728e403a76ce3af65670d4019e4e8d2264bc2499b2794
description: Automotive Cloud provides you a 360-degree view of all information about a vehicle on the default Vehicle record page layout. Maximize the vehicle and customer lifetime value with a connected and comprehensive view of key information on the Vehicle page.
products:
  - Automotive
release: "264"
---
# Default Page Layout for Vehicle

Automotive Cloud provides you a 360-degree view of all information about a vehicle on the default Vehicle record page layout. Maximize the vehicle and customer lifetime value with a connected and comprehensive view of key information on the Vehicle page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

The default Vehicle page layout has these predefined tabs.

## Details

Capture key details such as the vehicle identification number (VIN), chassis number, engine number, odometer status, and current owner. You can also capture information about odometer readings, market price and residual value, registration details, exterior and interior features, and vehicle manufacturing details. You can track information about servicing, recalls, subscriptions, and warranties related to the vehicle.

![Vehicle Details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_vehicle_details.png)

## Related

Get quick access to the list of accounts and contacts that are related to the vehicle asset. You can find the Asset Account Participant and Asset Contact Participant related lists on this tab.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note If you use relationship cards to represent stakeholder relationships for a vehicle, you can choose to remove this Related tab.

![Vehicle Related tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_vehicle_related.png)

## Parts & Accessories

A vehicle can have multiple spare parts and accessories related to it. While some parts and accessories are installed in a vehicle and make up the base configuration, others are compatible parts and accessories that can be installed, as needed. Service agents can get a comprehensive view of all parts and accessories built into the vehicle, and the ones that they can upsell or recommend to the customer.

![Parts and Accessories](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_vehicles_parts_and_accessories.png)

## Warranties

Each vehicle in your Salesforce org is also an Asset record. On this tab, you can view the warranties associated with the asset, such as standard warranties, warranty extensions, and even warranties for the underlying parts such as engines and tires.

![Warranties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_vehicles_warranties.png)

## Assets

A vehicle is a parent asset with multiple child assets such as the engine, wheels, tires, and other parts. A child asset can have other child assets, for example, the engine can have child assets for piston and battery. On this tab, you can view the hierarchy of the assets of the vehicle, which is the parent asset, by using the Asset Hierarchy component. You can also view assets that are marked as replacements, upgrades, or crossgrades for the vehicle asset and the related parts by using the Related Assets for Parent Assets component.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note Make sure the Related Assets related list is added to the asset page layout in your org. If the related list is not added to the Asset page, you won’t see the Related Assets for Parent Asset related list on the Asset tab of the Vehicle page.

![Assets](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_vehicles_assets.png)

## Claims

The Asset Claim Items related list shows a list of all claim items related to the parent asset of the vehicle. The claim items help you assess the type of work required to be performed on faulty items. So, the Asset Claim Items related list for the Neo\_Ionic\_ED4\_VXi can show claim items for all the parts in the vehicle along with details of claim participant, repair date, fault date,asset usage, and more.

## Appointments

The appointments tab shows two related lists.

- If the vehicle is used as an asset for test drives, the Test Drive Appointments related list can be added to the Vehicle page layout and it shows up under the Appointments tab.
- If the vehicle is sold to a customer and requires regular checkups and periodic maintenance, the Service Appointments related list can be added to the Asset page layout. If the related list is not added to the Asset page, you won’t see the Service Appointments for Parent Asset related list on the Vehicle page.

You can customize the Vehicle record page layout to add components such as Events and Milestones, Record Alerts, Timeline, Relationship Cards, and Actionable Relationship Center. You can also add other related lists to the Vehicle page such as Action Plans to create follow-up tasks for a Vehicle, or Approval History to audit approvals.

#### See Also

- [_Salesforce Help_: Manage Vehicle and Asset Information](https://help.salesforce.com/s/articleView?id=ind.auto_manage_vehicles_assets.htm&release=264.0.0&type=5 "Manage the lifecycle of assets and vehicle to effectively serve your customer needs. Use the vehicle console in Automotive Cloud and get information about vehicle details, stakeholder relationships, installed and compatible parts and accessories and asset relationships. You can also use the asset console to view warranties, claims, repair orders, and other activities. Understand how assets and vehicles are connected and learn how to promptly answer dealer and customer queries from the comprehensive vehicle and asset record pages.")