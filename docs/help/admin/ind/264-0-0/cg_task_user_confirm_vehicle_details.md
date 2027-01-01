---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a45addade25e55f4f8c6f90523560f72a13fa59132589fe603d10e503435ccc
title: Review Vehicle Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_confirm_vehicle_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_confirm_vehicle_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f96db62e47208d55e4e873df4bf514ff801bfea32e074c9bf2ada3bd3e99b8c
description: You can execute a tour only if the vehicle for the tour is compliant with legal and company requirements. Validate the vehicle details and update them if necessary. After you complete the basic vehicle inspection, you can even record vehicle mileage based on the tour configurations.
products:
  - Consumer Goods
release: "264"
---
# Review Vehicle Details

You can execute a tour only if the vehicle for the tour is compliant with legal and company requirements. Validate the vehicle details and update them if necessary. After you complete the basic vehicle inspection, you can even record vehicle mileage based on the tour configurations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22504e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22504e66 ">To review and modify vehicle details:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22504e66 ">
              <p>CGCloud Tour Driver </p>
              <p>OR</p>
              <p>CGCloud Retail Tour Driver AND CGCloud Retail
                User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Direct Store Delivery for Consumer Goods Offline Mobile App</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you modify the vehicle details, you must start a tour.

Before you review vehicle details keep this consideration in mind:

- You must complete the review vehicle details activity when both odometer reading and vehicle condition checks are required. Otherwise, you can skip this activity and explicitly complete start of the tour activities.

1. On the Tour Cockpit, on the Tour Details card, tap **View Tour**.
2. On the Review Vehicle Details tab, verify and update the vehicles for the tour, if necessary.
3. Verify and, if necessary, update the odometer reading of the vehicle.
    
    You must provide an odometer reading if your admin has set the Consider Mileage Odometer setting as Yes for the tour.
4. Select whether the vehicle is in good condition to start the tour.
    
    The default value is No. It’s required to complete the vehicle condition check based on the Consider Vehicle Status setting. You can skip this step if your admin has set the Consider Vehicle Status as No.
5. If the Vehicle checked is No, select the Vehicle Condition Status.
    
    You can skip this step if your admin has set the Consider Vehicle Status as No or Only Status for the tour.
6. Tap **back**.

On the Start Tour Activities card, the review vehicle details activity is completed.

#### See Also

- [Considerations for Tours at Start-of-Day in Consumer Goods Cloud Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_reference_user_consideration_validations_tours_mobile_app.htm&release=264.0.0&type=5 "Keep these considerations in mind when you as a delivery driver or van sales driver carry out the start-of-the-day activities for a tour on the Consumer Goods offline mobile app.")