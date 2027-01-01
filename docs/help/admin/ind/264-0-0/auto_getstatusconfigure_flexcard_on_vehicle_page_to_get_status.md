---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e536dfd075d450a86b55ad9a5f8000d98874e30318ab07ae9999dff284fc37b5
title: Configure Flexcard on Vehicle Page to Get Real-Time Status and Diagnostics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_getstatusconfigure_flexcard_on_vehicle_page_to_get_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_getstatusconfigure_flexcard_on_vehicle_page_to_get_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c89f0fcdf13980e4ebcd342ea003076a917f7da062c20106028c46f6d313f3c1
description: Add the ConnectedServicesVehicleStatusParentCard Flexcard to a Vehicle record page. The Flexcard shows key metrics of a vehicle’s real-time state as shared by the telematics provider. Users can also refresh the data on demand right from the Flexcard.
products:
  - Automotive
release: "264"
---
# Configure Flexcard on Vehicle Page to Get Real-Time Status and Diagnostics

Add the ConnectedServicesVehicleStatusParentCard Flexcard to a Vehicle record page. The Flexcard shows key metrics of a vehicle’s real-time state as shared by the telematics provider. Users can also refresh the data on demand right from the Flexcard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84325e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84325e63 ">To modify a page layout:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84325e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Make sure you know the API names of the metrics that the telematics provider sends to MuleSoft or any other integration layer that you use. If you use Qualcomm’s Car-to-Cloud telematics services, the data is sent to Salesforce via MuleSoft as part of the GET/sensor-elements API response.

1. Open a vehicle record page and click **Setup**.
    
    Make sure the Connected Services Active checkbox is selected for the vehicle.
2. Click **Edit Page**.
3. Drag the Flexcard component to the page.
    
    We recommend you add the component to the Connected Services tab on the page.
4. On the Component Properties panel, for Flexcard Name, search and select **ConnectedServicesVehicleStatusParentCard**.
5. For First Metric Name, enter the API name of the metric that you want to show.
    
    The name must match the API name of the metric that the telematics provider sends.
6. For First Metric Label, enter the name of the metric as shown to the user.
7. For First Metric Display Type, enter Text or ProgressBar.
    
    A metric appears as a progress bar only when the telematics provider sends the maximum and minimum values for the metric. By default, all metrics appear as text values.
8. To show more metrics, repeat steps 4–6.
    
    For example, to show two metrics, fill out fields such as Second Metric Name, Second Metric Label, and Second Metric Display Type.
9. Save your changes..
10. Click **Activation**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example

The telematics provider for Neo Motors sends this response when the Get Vehicle Status API is triggered:

```
{
  "message": "Successfully fetched the current values",
  "responseData": {
    "dataList": [
      {
        "id": 291504901,
        "name": "ENGINE_RPM",
        "unit": "rpm",
        "value": "27",
        "updatedTime": 1677296744089
      },
      {
        "id": 291504644,
        "name": "ODOMETER_READING",
        "unit": "km",
        "value": "25.0",
        "updatedTime": 1677296744996
      },
      {
        "id": 291504905,
        "name": "EV_BATTERY_LEVEL",
        "unit": "wh",
        "maxvalue": "100",
        "minvalue": "20",
        "updatedTime": 1677296742209
      }
```

Here’s how the admin specifies the Flexcard properties in Lightning App Builder for this response.

  
| Field | Value | Explanation |
| --- | --- | --- |
| First Metric Name | ENGINE\_RPM | The name of the metric as shared by the telematics provider. |
| First Metric Label | Revolutions Per Minute | The name of the metric that the user sees on a Vehicle record page. |
| First Metric Display Type | Text | The data appears as text that shows the current value based on the Value field of the metric as shared by the telematics provider. |
| Second Metric Name | ODOMETER\_READING | The name of the metric as shared by the telematics provider. |
| Second Metric Label | Latest Odometer Reading | The name of the metric that the user sees on a Vehicle record page. |
| Second Metric Display Type | Text | The data appears as text that shows the current value based on the Value field of the metric as shared by the telematics provider. |
| Third Metric Name | EV\_BATTERY\_LEVEL | The name of the metric as shared by the telematics provider. |
| Third Metric Label | Charge Remaining | The name of the metric that the user sees on a Vehicle record page. |
| Third Metric Display Type | ProgressBar | The data appears with a progress bar that computes the remaining charge based on the maximum and minimum values of the metric as shared by the telematics provider. |