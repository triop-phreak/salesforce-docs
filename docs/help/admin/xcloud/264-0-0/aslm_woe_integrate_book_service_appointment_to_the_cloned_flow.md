---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af97c9a7b3c2fc6c2e31e4576ff3faedc4b97b94d3aab9aabdeab248f0c8fa5e
title: Integrate Book Service Appointment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_woe_integrate_book_service_appointment_to_the_cloned_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_integrate_book_service_appointment_to_the_cloned_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c47fd1422e29eb2290d626d32ebb9f133f4ffb2c2bc6da710623916ca4c2a99b
description: On the cloned Work Order Estimation (WOE) flow, integrate Book Service Appointment (BSA) by completing the BSA setup and modifying the WOE flow.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Integrate Book Service Appointment

On the cloned Work Order Estimation (WOE) flow, integrate Book Service Appointment (BSA) by completing the BSA setup and modifying the WOE flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35089e69">REQUIRED USER PERMISSIONS</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35089e72">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER PERMISSIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d35089e69 ">To create and update custom quote:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d35089e72 ">
              <p>Salesforce Field Service</p>
              <p>AND</p>
              <p>Salesforce Pricing
                Admin</p>
              <p>AND</p>
              <p>Salesforce Pricing Manager</p>
              <p>AND</p>
              <p>Salesforce Pricing Design
                Time User</p>
              <p>AND</p>
              <p>Book Service Appointment</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Field Service
                Scheduling</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, complete the BSA [setup](https://help.salesforce.com/s/articleView?id=xcloud.aslm_bookservice_set_up_book_service_appointment_parent.htm&language=en_US). Make sure this setup includes the required [licenses](https://help.salesforce.com/s/articleView?id=xcloud.aslm_bookservice_licenses.htm&language=en_US) and the corresponding setup [URL](https://help.salesforce.com/s/articleView?id=xcloud.aslm_bookservice_launch_book_service_appointment_flow.htm&language=en_US).

1. From the App Launcher, find and select **Flows**.
2. Find and open the newly created WOE flow.
3. Select **Open Flow**, and find and select the **Finish Quote Approval** page.
4. Find and select the **Finalize Quote Approval** component.
5. On the component page, under the Screen Properties, enter the Book Service Appointment URL that you created when you [launched Book Service Appointment](https://help.salesforce.com/s/articleView?id=xcloud.aslm_bookservice_launch_book_service_appointment_flow.htm&language=en_US).
6. Select **Done**.
7. Save the changes and activate the flow.