---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17c26e6fc51b496bb2428c5c8f6e0da584c0c8dcb0aa3c8e5907fa87878159f6
title: Vehicle Fields in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_vehicle_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_vehicle_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 385f82e94faabd9efc94fda2e19057e6c2e9d8e3600a43b0595f0892faf12042
description: Review the fields available on a Vehicle record. Create records to store the details of each vehicle that’s manufactured in your company, stocked at your dealerships, or sold to customers. You can also bring in data from external sources and dealer management systems to create Vehicle records.
products:
  - Automotive
release: "264"
---
# Vehicle Fields in Automotive Cloud

Review the fields available on a Vehicle record. Create records to store the details of each vehicle that’s manufactured in your company, stocked at your dealerships, or sold to customers. You can also bring in data from external sources and dealer management systems to create Vehicle records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

The table lists the fields that are available on the Details tab on a Vehicle record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note In Spring ‘24, we’re deprecating the field Odometer Status and we’ve introduced the field Odometer State. Odometer Status will be permanently retired in the Winter ‘24 release. Make sure you update your business processes to replace the deprecated field with the new field.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:75%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13738e67">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13738e70">Definition</th>
        </tr>
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13738e76">
            <strong>General Information</strong>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Vehicle Name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The name of a vehicle, such as Neo Ionic EV VXi Blue 2018.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Status</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The status of the vehicle, such as At Dealer Location, In Service, In Repair, or In
            Manufacturing.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Current Owner</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The current owner of the vehicle. This can be a person or a business account.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Asset</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The Asset record associated with the vehicle. Remember, each vehicle is also an
            asset.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Vehicle Definition</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The Vehicle Definition record that specifies the standard configurations for the
            model.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Vehicle Identification Number</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The unique identification number of the vehicle, which is usually an alphanumeric value
            that’s between 16 and 18 characters.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Engine Number</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The unique identification number of the engine installed in the vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Chassis Number</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The unique identification number of the body frame of the vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Telematics Service Active</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">Checkbox that indicates whether telematics services are installed in the vehicle or
            not. Telematics services help collect the performance data of the vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Location</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The address where the vehicle is placed.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Condition Type </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The current condition of the vehicle such as Old, New, or Scrap.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">External System Vehicle Identifier</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The unique identifier of a vehicle in an external system.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d13738e67 d13738e70 d13738e76 ">
            <strong>Odometer Readings</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Odometer Reading Date</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The date when the odometer reading was last recorded. For a vehicle that’s resold, this
            value gets updated each time it’s sold.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Last Odometer Reading</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The last recorded odometer reading. For a vehicle that’s resold, this value would get
            updated with each transaction.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Odometer Reading Unit of Measure</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The unit of measure for the odometer reading, such as kilometers or miles. Your admin
            can set up the Unit of Measure.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Odometer Status (Deprecated)</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The current condition of the odometer, such as New, Altered, Replaced, Tampered,
            Exempt, or Exceeds Mechanical Limits. Don’t use this field starting Spring ‘24
            release.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Odometer State</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The current condition of the odometer, such as New, Altered, Replaced, Tampered,
            Exempt, or Exceeds Mechanical Limits. Use this field starting Spring ‘24 release.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d13738e67 d13738e70 d13738e76 ">
            <strong>Market Price and Residual Value</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Market Price</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The current market price of the vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Market Price Date</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The date when the market price was calculated.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Market Price Source</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The source that provided the market price, such as Kelly Blue Book or NADA.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Average Market Value</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The average market value of the vehicle as determined by pricing engines.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Highest Market Value</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The highest market value of the vehicle as determined by pricing engines.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Lowest Market Value</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The lowest market value of the vehicle as determined by pricing engines.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Latest Residual Value</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The current value of a used car based on the depreciation value and original
            value.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Latest Residual Value Date</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The date when the residual value was last calculated.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d13738e67 d13738e70 d13738e76 ">
            <strong>Registration Details</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Registration Validity Date</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The date when the registration validity ends for the vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Registration Number</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The registration number or the license plate number of the vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Registration Region Code </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The unique identification code of the area or region where the vehicle was registered,
            such as CA or DL.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d13738e67 d13738e70 d13738e76 ">
            <strong>External and Internal Features</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Exterior Color</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The exterior color of the vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Interior Color</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The interior color of the vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Upholstery Type </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The type of material used in the upholstery of the vehicle, such as leather, fabric, or
            vinyl.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Upholstery Color</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The color of the upholstery used in the vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Front Rim Size</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The rim size of the front wheels of the vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Rear Rim Size</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The rim size of the rear wheels of the vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Front Tire Size</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The size of the front tires of the vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Rear Tire Size</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The size of the rear tires of the vehicle.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d13738e67 d13738e70 d13738e76 ">
            <strong>Powertrain and Head Unit</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Head Unit Name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The name of the head unit installed in the vehicle, such as the car stereo name or the
            in-dash stereo name.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Gear Box Type</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The type of gear box used in the vehicle, such as AMT, CVT, or Torque
            Converter.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Steering Type</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The type of steering wheel used in the vehicle, such as hydraulic power steering (HPS),
            electric power hydraulic steering (EPHS), or fully electric power steering (EPS).</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Cylinder Count</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The number of cylinders in the vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Head Unit Security Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The anti-theft code or security code that unlocks the head unit of the vehicle. If the
            factory car stereo is stolen from the vehicle, the head unit becomes inoperable without this
            code.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Ignition Key Code</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The unique code for a vehicle's ignition key that’s useful when the key is stolen or
            replaced.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d13738e67 d13738e70 d13738e76 ">
            <strong>Manufacturing Details</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Manufactured Date</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The date when the vehicle was manufactured.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Manufacturing Batch Number</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The number of the manufacturing batch to which the vehicle belongs.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Manufacturing Plant Name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The name of the plant or factory where the vehicle was manufactured.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Stock Code </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The unique code assigned to the vehicle at the dealership to track the
            inventory.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d13738e67 d13738e70 d13738e76 ">
            <strong>Service and Recalls</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Last Service Date</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The date when the vehicle was last serviced. </td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Active Service Contract Count</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The number of active service contracts drawn on the vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Recall Eligible</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">Checkbox that indicates whether any recalls were issued for the vehicle or not.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Active Recall Count </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The number of active recalls for the vehicle.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d13738e67 d13738e70 d13738e76 ">
            <strong>Subscriptions and Warranties</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Active Subscription Count</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The number of active subscriptions related to the vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Active Warranty Count </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The number of active warranties related to the vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Manufacturer Warranty Start Date</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The date when the factory warranty starts for the vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Manufacturer Warranty End Date</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The date when the factory warranty ends for the vehicle.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d13738e67 d13738e70 d13738e76 ">
            <strong>Auto-Populated Fields</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Make Name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The make name specified on the Product record related to this vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Model Name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The model name specified on the Product record related to this vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Model Year</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The model year specified on the Product record related to this vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Trim Level</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The trim level specified on the Vehicle Definition record related to this
            vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Classification</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The vehicle classification specified on the Vehicle Definition record related to this
            vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Fuel Source</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The fuel source specified on the Vehicle Definition record related to this
            vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Drivetrain System</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The drivetrain system specified on the Vehicle Definition record related to this
            vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="General Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e67 d13738e76 ">Engine Name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13738e70 d13738e76 ">The engine name specified on the Vehicle Definition record related to this
            vehicle.</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [_Salesforce Help_: Manage Vehicles with Default and Additional Components](https://help.salesforce.com/s/articleView?id=ind.auto_vehicle_page_layout.htm&release=264.0.0&type=5 "The Vehicle record page is your single source of truth for all information related to a vehicle. Explore the tabs that appear by default in the page layout, and customize the page to add components that enhance your users’ experience. Automotive Cloud helps you get a connected and comprehensive view of the information about each vehicle in your system, whether you’re an original equipment manufacturer (OEM) or a dealer. You can use integration techniques to bring in data from telematics and advanced driver assistance systems. You can also show information about service and repair history, order and contract details, and inspections. Use components like Events and Milestones, Timeline, Record Alerts, Interest Tags, Actionable Relationship Center, and Relationship Cards to transform the dealer and customer experience.")