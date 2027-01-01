---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5c3a9dee4d9984ef3c003581b08fd533639bd50834f4bfe83abe44d2fed4bd5
title: Create Tours from a Tour Template (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_tours_from_tourtemplate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_tours_from_tourtemplate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3240812c170c7986511c04800dff4732c949bbfb4e03a22e083ffbe2b4fe2afc
description: Use Tours to create executable trips that are assigned to a specific day and user with tour-specific characteristics and configurations. You can create a van sales tour independently of a route.
products:
  - Consumer Goods
release: "264"
---
# Create Tours from a Tour Template (Enhanced Model)

Use Tours to create executable trips that are assigned to a specific day and user with tour-specific characteristics and configurations. You can create a van sales tour independently of a route.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Performance</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96284e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e64 ">To manage tours:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e64 ">Direct Store Delivery for Consumer Goods Offline Mobile App</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Tours**.
2. Click **New Tour via Tour Template**.
3. Select the tour template from the list of active tour templates.
4. Enter the tour name, description, and other details as required.
    
    The system presets all the tour information from the tour template and in turn the tour checks and tour object references. If you didn't specify these details in the tour template, you can do so when you create a tour.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:37.03703703703704%">
              <col style="width:62.962962962962955%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96284e132">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96284e135">Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Default Driver</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Warehouse driver mapped to a tour.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Route</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Reference to a route. You can create a tour from a route or without a route by using
                  the tour template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Sales Org</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Sales org of the tour. The default value is set as the sales org of the tour
                  template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Message</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Notes for the driver.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Status</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Status of the tour. The default status is Open. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Start Date Time</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Start date of the tour. The default value is set as Today’s date; time: 10:30
                  AM.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">End Date Time</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">End date of the tour. The default value is 12/30/2099; time: 10:30 AM.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Start Warehouse</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Warehouse at the start of the tour.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">End Warehouse</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Warehouse at the end of the tour.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Consider Mileage</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">
                  <p>Specifies whether the driver must document odometer readings at the start and end of
                    a tour. Possible values are:</p>
                  <ul>
                    <li>Yes (Must be aligned with the Odometer Photo Required field)</li>
                    <li>No</li>
                    <li>Optional</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Consider Vehicle Status</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">
                  <p>Specifies whether the driver must check the vehicle (truck or trailer or both) for
                    damage at the beginning and end of the tour. Possible values are</p>
                  <ul>
                    <li>No</li>
                    <li>Only Status</li>
                    <li>Status + Reason</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Default Currency</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Currency of the cash or invoice transactions during a tour.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Cash Handling Required</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Specifies whether the driver performs cash-related actions during the tour
                  execution. This field is reserved for future use.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Default Tour Visit Duration</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Specifies the duration of each visit in a tour. The duration is measured in minutes
                  and is applicable for visits in an independent tour. The duration setting at the tour
                  overwrites the duration set at the tour template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Odometer Photo Required</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Verifies that the user documents the odometer reading at the start and the
                  end of the day with a picture.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Allow Start Day Time Tracking</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Enables time tracking for the tour at the start of the day.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Allow End Day Time Tracking</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Enables time tracking for the tour at the end of the day.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Allow Start Day GPS Tracking</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Validates user GPS location against warehouse location at the start of the
                  day.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Allow End Day GPS Tracking</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Validates user GPS location against warehouse location at the end of the
                  day.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Allow Start Day Geofencing</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Enables GPS tracking at the start of the day.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Allow End Day Geofencing</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Enables GPS tracking at the end of the day.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Consider Vehicle</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">
                  <p>Specifies the vehicles for which the driver has to provide identification (license
                    number). Possible values are</p>
                  <ul>
                    <li>No</li>
                    <li>Truck</li>
                    <li>TruckTrailer</li>
                    <li>TruckTrailers</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Cash Check In Required</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Specifies whether the cash check-in at the end of each tour is mandatory.
                  This field is reserved for future use.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Multiple Cash Check In Allowed</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Specifies whether multiple cash check-ins are possible for a tour. This
                  field is reserved for future use.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Express Check Out</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Specifies whether express checkout is allowed for this template. The default value
                  is No. This field is reserved for future use.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Seal Scanning Required</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Indicates if the user must scan seals when you select the Express Check-Out
                  field. This field is reserved for future use.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Odometer Start</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Mileage of the truck before starting the tour.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Odometer End</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Mileage of the truck after completing the tour.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Truck</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Vehicle of the type Truck Fast or Truck Slow that the driver can use during the
                  tour. Reference to the vehicle.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Trailer 1</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Vehicle of the type Trailer that the driver can use during the tour. Reference to
                  the vehicle.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Trailer 2</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Second vehicle of the type Trailer that the driver can use during the tour.
                  Reference to the vehicle.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Truck ok Start</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Specifies the truck (and trailer) condition before the driver starts the tour. It’s
                  required for the tour driver to complete the vehicle condition check based on the Consider
                  Vehicle Status setting. You can skip the step when Consider Vehicle Status is set as
                  No.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Truck ok End</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Specifies the vehicle condition at the end of the tour.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Truck Status Start</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">
                  <p>If the Truck ok Start is Yes, specify the type of damage observed before starting
                    the tour. Possible values are</p>
                  <ul>
                    <li>Brakes—Brakes are broken</li>
                    <li>Lights—Lights are broken</li>
                    <li>Mirror—Wing mirror is broken</li>
                    <li>Misc</li>
                    <li>Paint—Paint scratch</li>
                    <li>Tires—Flat tires</li>
                    <li>Vehicle—Vehicle damaged</li>
                    <li>Wash—Screenwash empty</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Truck Status End</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">
                  <p>When the Truck ok End is Yes, specify the type of damage observed after the tour
                    finishes. Possible values are</p>
                  <ul>
                    <li>Brakes—Brakes are broken</li>
                    <li>Lights—Lights are broken</li>
                    <li>Mirror—Wing mirror is broken</li>
                    <li>Misc</li>
                    <li>Paint—Paint scratch</li>
                    <li>Tires—Flat tires</li>
                    <li>Vehicle—Vehicle damaged</li>
                    <li>Wash—Screenwash empty</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Cancel Reason</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">
                  <p>Reason for tour cancellation. Possible values are</p>
                  <ul>
                    <li>Route Closed</li>
                    <li>Vehicle Problems</li>
                  </ul>
                  <p style="margin-bottom:0;">Cancel Reason is required if tour status is Canceled.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e132 ">Cancel Note</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d96284e135 ">Cancellation notes for the driver.</td>

              </tr>
            </tbody>
          </table>
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)
    
    Note The Cancel Information section is shown only when the status is Canceled.
5. Save your changes.