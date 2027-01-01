---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46c4db4263c068d83c56fdd7ae4957e3502c55d94d79779fbd956b1e33340419
title: Create Vehicle Definitions in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_create_vehicle_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_create_vehicle_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1e5939bc59a5a39b9f2552d2f953d8938e438c3ee7a94ad08be5fe5c37c6d8f
description: Create Vehicle Definition records to capture key information about the specifications of a vehicle model. The make, model, model year, body style, trim level, and other details impact the cost of a vehicle. While you create Product records for a vehicle type, create Vehicle Definition records to add more details, such as the vehicle's dimensions, and battery, fuel, and transmission specifications.
products:
  - Automotive
release: "264"
---
# Create Vehicle Definitions in Automotive Cloud

Create Vehicle Definition records to capture key information about the specifications of a vehicle model. The make, model, model year, body style, trim level, and other details impact the cost of a vehicle. While you create Product records for a vehicle type, create Vehicle Definition records to add more details, such as the vehicle's dimensions, and battery, fuel, and transmission specifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Make sure you create Geo Country records before you create vehicle definitions.

Here’s information about the fields available on a Vehicle Definition record.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:66.66666666666666%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80659e67">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80659e70">Definition</th>
        </tr>
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80659e76">Model Specifications</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Vehicle Classification</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The classification or category of the vehicle such as sport, utility, or sedan.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Model Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The unique code for the vehicle model.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Variant Name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The variant of a specific vehicle model, such as Neo EV White XD.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Geo Country</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The country associated with the specific vehicle model and variant. Sometimes a company
            can launch different variants of the same vehicle model for different countries. The vehicle
            can have different stylistic specifications and a different name.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Product</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The product related to the vehicle definition. Details such as make name, model name,
            vehicle trim level and classification are populated on the product record.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d80659e67 d80659e70 d80659e76 ">
            <strong>Stylistic Details</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Transmission System</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The transmission type of the vehicle, such as manual or automatic.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Body Type</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The body type or style of the vehicle model, such as hatchback, SUV, or coupe.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Door Style</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The style of doors in the vehicle model, such as wing doors, swing-up doors, or
            switchblade doors.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Door Count</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The number of doors in the vehicle model, such as 2 or 4.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d80659e67 d80659e70 d80659e76 ">
            <strong>Emission Details</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Emission Standard</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The emission standard applicable to the vehicle model, such as EURO 5, or LEV.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Fuel Source</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The power source used in the vehicle such as Gasoline, CNG, Hybrid, Battery, or
            Diesel.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Fuel Tank Capacity</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The volume of fuel that the tank can hold, such as 45 liters or 12 gallons.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d80659e67 d80659e70 d80659e76 ">
            <strong>Battery Details</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Battery Type</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The type of battery used in the vehicle model, such as Lithium Ion,lead acid battery
            (Wet Cell), or gel cell battery (Dry Cell).</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Auxiliary Battery Type</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The type of supplemental battery used in the vehicle model, such as deep cycle battery,
            lithium ion (Li-Ion) battery, or nickel metal hydride battery.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Battery Capacity</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The total charge or energy capacity of the battery, such as 100 kWh, or 35 AH.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Battery Minimum Range</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The minimum distance the vehicle travels on a single charge, such as 50 miles.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Battery Maximum Range</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The maximum distance the vehicle travels on a single charge, such as 200 miles.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d80659e67 d80659e70 d80659e76 ">
            <strong>Engine Details</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Engine Name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The engine used in the vehicle model, such as 1.0 TFSI Ultra 70 kW.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Engine Capacity</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The engine capacity of the vehicle model, such as 1900 cc.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Maximum Torque</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The maximum torque for the vehicle model, such as 113 NM.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Total Power</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The maximum power that the vehicle model can deliver, such as 88 BHP.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Drivetrain System</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The drivetrain system used in the vehicle model, such as RWD, FWD, or AWD.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d80659e67 d80659e70 d80659e76 ">
            <strong>Dimensions</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Maximum Gross Weight</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The weight of the vehicle model plus the maximum payload that it can carry, such as
            4500 pounds or 3000 kg.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Curb Weight</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The weight of the vehicle model without any payload, such as 3000 pounds or 2000
            kg.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Length</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The length of the vehicle model, such as 4314 mm.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Height</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The height of the vehicle model, such as 1620 mm.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Width</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The width of the vehicle model, such as 1809 mm.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Wheelbase</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The distance between the front and rear axles, such as 2585 mm.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d80659e67 d80659e70 d80659e76 ">
            <strong>Speed Details</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Acceleration Time</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The change in velocity in a defined unit of time, such as 0–60 mph in 4 seconds or 8.3
            seconds.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Top Speed</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The highest speed the vehicle model can achieve, such as 180 kmph.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d80659e67 d80659e70 d80659e76 ">
            <strong>Fuel Economy Details</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Urban Fuel Economy</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The fuel consumption in the city-driving environment, such as 11.5 kmpl or 40
            mpg.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Extra Urban Fuel Economy</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The fuel consumption in the country roads and motorways driving environment, such as 13
            kmpl or 44 mpg.</td>

        </tr>
        <tr class="">
          <td data-label="Model Specifications" class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e67 d80659e76 ">Combined Fuel Economy</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80659e70 d80659e76 ">The overall fuel consumption, which is the average of urban and extra-urban fuel
            consumption, such as 12.3 kmpl or 42 mpg.</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note In Spring ‘24, we’re deprecating the following fields, and we’ve introduced new fields to replace them. The deprecated fields will be permanently retired in the Winter ‘24 release. Make sure you update your business processes to replace the deprecated fields with the new fields.

 
| Deprecated Field | New Field To Use |
| --- | --- |
| Door Style Type | Use the field Door Style. |
| Drivetrain Type | Use the field Drivetrain System. |
| Fuel Type | Use the field Fuel Source. |
| Transmission Type | Use the field Transmission System. |

![A vehicle definition record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_bpvd_vehicle_definition.png)