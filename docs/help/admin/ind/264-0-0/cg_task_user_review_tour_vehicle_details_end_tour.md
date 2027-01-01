---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a43d04e7f79e525d6e95547a600cea68b788845c22b478e9c1f388fef1f9e49
title: Review Tour and Vehicle Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_review_tour_vehicle_details_end_tour.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_review_tour_vehicle_details_end_tour.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36665974e3ca2a5efb059e8c9013b4855724c9182ab46577b82e1a9c5515066d
description: Review the tour and vehicle information and update them if necessary at the end-of-the-day. Document the end warehouse, complete the basic vehicle inspection, record vehicle mileage depending on the tour configurations.
products:
  - Consumer Goods
release: "264"
---
# Review Tour and Vehicle Details

Review the tour and vehicle information and update them if necessary at the end-of-the-day. Document the end warehouse, complete the basic vehicle inspection, record vehicle mileage depending on the tour configurations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33400e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33400e60 ">To manage tour and vehicle details:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33400e60 ">
              <p>CGCloud Tour Driver </p>
              <p>OR</p>
              <p>CGCloud Retail Tour Driver AND CGCloud Retail
                User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Direct Store Delivery for Consumer Goods Offline Mobile
                App</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure at least one tour is running and all visits for the tour are completed or canceled.

Look at these considerations when you review tour and vehicle details:

- Complete the Review vehicle details activity when odometer reading and vehicle condition checks are required. Otherwise, you can skip this activity.
- The actual tour end date is set as the current date and time.
- You must enter a valid odometer reading. The system shows a validation message when you provide an invalid odometer reading, such as a non-numerical value or when the odometer’s end reading is less than the odometer’s start reading.

1. On the Tour Cockpit, on the Tour Details card, tap **View Tour**.
2. On the Tour Details tab, if necessary, select **End Warehouse**, and tap **back**.
    
    The end warehouse you select can be different from the start warehouse, depending on the Consider Multiple Warehouses setting of the tour. See [End Tour Configurations](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_configurations_end_tour_for_mobileapp.htm&type=5&language=en_US).
3. On the Review Vehicle Details tab, update the odometer reading of the vehicle. You can skip this step if your admin has set the Consider Mileage Odometer setting as Yes for the tour.
4. Select the vehicle condition during end tour.
    
    The default value is No. You can skip this step if your admin has set the Consider Vehicle Status as No.
5. If the vehicle isn't in good condition to complete the tour, select the end tour vehicle condition reason.
    
    You can skip this step if your admin has set the Consider Vehicle Status as No or has selected Only Status for the tour.
6. Tap **back**.

On the End Tour Activities card, the review vehicle details activity is shown as completed.