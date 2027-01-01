---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c435a800ab160c19a58a9b7623ef5efb74af4f3951fa017a36dfbe1b6d073eba
title: Set Default Preferences for Revenue Schedule for Media
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_revenue_schedule_setup_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_setup_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fefd0d0a3346da855550e1bd7f5ae60d3d44b99c13f797b42f78126f4a3d7b09
description: Admins can decide the default selections and behavior of the Revenue Schedule component. These default help sales teams generate and manage revenue schedules with minimal clicks. The defaults that admins configure are applicable for everyone who uses the Revenue Schedule component.
products:
  - Media
release: "264"
---
# Set Default Preferences for Revenue Schedule for Media

Admins can decide the default selections and behavior of the Revenue Schedule component. These default help sales teams generate and manage revenue schedules with minimal clicks. The defaults that admins configure are applicable for everyone who uses the Revenue Schedule component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62757e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62757e61 ">To create Ad Availability View Configuration records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62757e61 ">Media Cloud Designer permission set</td>

          </tr>
        </tbody>
      </table>

Here are the list of Ad Availability View Configuration records that admins must add:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62757e97">Business Purpose</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62757e100">Record Configuration</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62757e103">Possible Customization</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d62757e97 ">Select the default calendar used to generate revenue schedules</td>

            <td data-label="Record Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d62757e100 ">
              <ul>
                <li>Name: Revenue Schedule: Default Calendar Type</li>

                <li>Active: Selected</li>

                <li>Configuration Key: revenue-schedule-default-calendar-type</li>

                <li>Configuration Value: broadcast</li>

              </ul>
            </td>

            <td data-label="Possible Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d62757e103 ">To select the Gregorian calendar as the default calendar, change the value of
              the Configuration Value field to: <var>gregorian</var>.</td>

          </tr>
          <tr class="">
            <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d62757e97 ">Select the default split logic for revenue schedules that are generated</td>

            <td data-label="Record Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d62757e100 ">
              <ul>
                <li>Name: Revenue Schedule: Default Revenue Split Type</li>

                <li>Active: Selected</li>

                <li>Configuration Key: revenue-schedule-default-split-type</li>

                <li>Configuration Value: equal</li>

              </ul>
            </td>

            <td data-label="Possible Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d62757e103 ">To generate schedules that split revenue across periods in proration by
              default, change the value of the Configuration Value field to:
              <var>proration</var>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d62757e97 ">Select the default number of periods displayed on the Revenue Schedule
              component</td>

            <td data-label="Record Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d62757e100 ">
              <ul>
                <li>Name: Revenue Schedule: Default Page Size</li>

                <li>Active: Selected</li>

                <li>Configuration Key: revenue-schedule-default-page-size</li>

                <li>Configuration Value: 5</li>

              </ul>
            </td>

            <td data-label="Possible Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d62757e103 ">To make sure that the sales team can view the revenue schedules for 10 periods
              by default, change the value of the Configuration Value field to:
              <var>10</var>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d62757e97 ">Select the opportunity stages during which sales teams can generate revenue
              schedules</td>

            <td data-label="Record Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d62757e100 ">
              <ul>
                <li>Name: Revenue Schedule: Opportunity Stage Validation</li>

                <li>Active: Selected</li>

                <li>Configuration Key: revenue-schedule-opportunity-stage-validation</li>

                <li>Configuration Value: ["Prospecting","Qualification","Needs Analysis"]</li>

              </ul>
            </td>

            <td data-label="Possible Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d62757e103 ">To enable sales teams to generate revenue schedules at any opportunity stage
              between Prospecting and Value Proposition, change the value of the Configuration
              Value field to: <var>["Prospecting","Qualification","Needs Analysis", "Value
                Proposition"]</var>.</td>

          </tr>
          <tr class="">
            <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d62757e97 ">Select the currency field basis which adjusted amounts are calculated for
              opportunity products</td>

            <td data-label="Record Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d62757e100 ">
              <ul>
                <li>Name: Revenue Schedule: Adjustment Basis Field</li>

                <li>Active: Selected</li>

                <li>Configuration Key: revenue-schedule-adjustment-field</li>

                <li>Configuration Value: "BilledAmount"</li>

              </ul>
            </td>

            <td data-label="Possible Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d62757e103 ">
              <ul>
                <li>To set Booked Amount as the field basis which adjusted amounts are calculated
                  for revenue schedules, change the value of the Configuration Value field to:
                  <var>BookedAmount</var>.
                </li>

                <li>To set a custom field named Paid Amount as the basis which adjusted amount are
                  calculated for revenue schedules, change the value of the Configuration Value
                  field to: <var>PaidAmount__c</var>.<p>Adjusted amounts can only be
                    calculated on the basis of Currency data type fields. If you want to use a
                    custom field to calculate the adjusted amount, make sure that the Currency
                    data type field is added as a custom field on the Opportunity Line Item
                    Schedule Actual object.</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

To learn about how Ad Availability View Configuration records work in Media Cloud, see [How Ad Availability View Configuration Records Work](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_learn.htm&language=en_US).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_tip.png)

Tip Admins can work with the sales team to understand their preferences and then configure the Ad Availability View Configuration records based on the sales team's requirements.

1. From the App Launcher, search and select **Ad Availability View Configuration**.
2. Click **New** and enter values for these fields based on the values in the preceding table:
    - Name
    - Active
    - Configuration Key
    - Configuration Value
3. Save your changes.
4. Repeat steps 1 to 3 for all the Ad Availability View Configuration records mentioned in the preceding table.