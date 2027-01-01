---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 152cc680ba5529c25ac6202070a6604c38642c721a792912a61e43d6223589e2
title: How Assets and Vehicles Are Related in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_relationship_assets_vehicles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_relationship_assets_vehicles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b949aa3060f7f225103044651bde2c1447b700ae5db7d9e3c00189c9e5b2d0bd
description: An asset is either a physical item that you sell or it’s something that you install as part of another item. Each vehicle finally sold to a customer is an asset in Automotive Cloud. Likewise, all the parts and accessories that are finally installed in vehicles or sold as spares to customers are also assets. With asset-level information, original equipment manufacturers (OEMs) and dealers can get complete visibility into a vehicle, its associated parts, and accessories.
products:
  - Automotive
release: "264"
---
# How Assets and Vehicles Are Related in Automotive Cloud

An asset is either a physical item that you sell or it’s something that you install as part of another item. Each vehicle finally sold to a customer is an asset in Automotive Cloud. Likewise, all the parts and accessories that are finally installed in vehicles or sold as spares to customers are also assets. With asset-level information, original equipment manufacturers (OEMs) and dealers can get complete visibility into a vehicle, its associated parts, and accessories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## Assets and Vehicle Fields

All vehicles are assets, but all assets are not vehicles.

Some details are commonly captured across all types of assets, whether they’re vehicles or parts and accessories. Examples include name, quantity, price per unit, related account and contact, and date of purchase or installation. For a vehicle asset, you want to capture additional details that are specific to automotive use cases, such as the market value, registration details, odometer readings, and more. To capture vehicle-specific details, you create a Vehicle record in addition to the Asset record.

Vehicle records act like extensions of the Asset record to capture vehicle-specific information. So, Neo Power XS-Equinox Black with VIN number 4S1YL65888P411429 is both an Asset and a Vehicle record. But the engine used in this car, Neo Engine\_9S with serial number SER678954 is just an Asset record.

## Assets and Vehicles in Relation to Products

Think of assets as specific instances of a product. For example, if Neo Power XS-Equinox is a specific vehicle model, a physical car built to this model’s specifications is a Vehicle record and at the same time, an Asset record.

Now, think of a product such as an electric car battery, Neo Furio Battery\_8A, compatible with specific vehicle models. Each battery with this product’s specifications that is manufactured, installed, or sold, is an Asset record, but not a Vehicle record.

## Asset Information Shown on Vehicle

Automotive Cloud extracts data from a vehicle’s asset record to show key information on the Vehicle page so that users can get a 360-degree view of a car. Examples include information about the hierarchy of child assets, related assets like upgrades and replacements, asset milestones, and asset account and contact participants. If you have enabled Automotive Scheduler in your org, you can also view the list of test drive appointments for a Vehicle record where the Asset is used as service resource.

Automotive Cloud also gives you an asset console that you can use to get a 360-degree view of parts and accessories. The asset console comes with a predefined timeline showing work orders, related lists showing information about claims, warranties, repair orders, cases, and an Actions & Recommendations component.

If you have Field Service enabled in your org, you can also take advantage of capabilities such as scheduling inspections, and associating maintenance plans with an asset. Then, you can configure timelines and related lists on Vehicle that show the information about maintenance plans, inspections, and work orders from the underlying Asset record.

![An Asset record with a related Vehicle lookup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_vehicle_asset_to_model_vehicle_parts.png)