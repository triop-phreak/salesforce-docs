---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 484f1453790ed33aff335bffd85f3ebe63cd7889ff98660cd304ad539eeb9e2d
title: Work Order Fields for Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_work_order_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_work_order_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8dc3b1f30af5af5c38e90327fbeb5248a2249e831dfe7db29cef77462eca9ae5
description: Work orders have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.
products:
  - Field Service
release: "264"
---
# Work Order Fields for Field Service

Work orders have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35238e70">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35238e73">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Account</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The account associated with the work order.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Address</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The compound form of the address where the work order is completed. The work
            order’s service appointments and line items inherit its address, though the address on
            line items can be updated.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Asset</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The asset associated with the work order.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Business Hours</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The business hours associated with the work order.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Case</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The case associated with the work order.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">City</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The city where the work order is completed. Maximum length is 40
            characters.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Contact</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The contact associated with the work order.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Country</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The country where the work order is completed. Maximum length is 80
            characters.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Currency ISO Code</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">Three-letter currency code. Available only if the multicurrency feature is
            enabled.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Description</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The description of the work order. We recommend describing the steps a user takes
            to mark the work order Completed.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Discount</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">(Read Only) The weighted average of the discounts on all line items on the work
            order. It can be any positive number up to 100.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Duration</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">
            <p>The estimated time required to complete the work order. Specify the duration unit
              in the Duration Type field. </p>
            <p style="margin-bottom:0;"><span id="fs_work_order_fields__rollupsummary"><a name="fs_work_order_fields__rollupsummary"><!-- --></a>Work order duration and work
                order line item duration are independent of each other. If you want work order
                duration to automatically show the sum of the work order line items’ duration,
                replace the Duration field on work orders with a custom roll-up summary
                field.</span></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">DurationInMinutes</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The estimated time required to complete the work order, in minutes. This field is
            for internal use.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Duration Type</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The unit of the duration: Minutes or Hours.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">End Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The date when the work order is completed. This field is blank unless you set up
            automation to configure it. For a sample workflow rule that configures the Start Date
            field (a similar field), see Start Date.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Entitlement</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The entitlement associated with the work order.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Entitlement Process End Time</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The time the work order exits an entitlement process. If an entitlement process
            applies to a work order, this field appears.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Entitlement Process Start Time</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The time the work order entered an entitlement process. If an entitlement process
            applies to a work order, this field appears.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Generated from maintenance plan</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">
            <p>(Read Only) Indicates that the work order was generated from a maintenance plan
              rather than manually created. </p>
            <p style="margin-bottom:0;">This option is deselected for work orders that were
              generated from maintenance plans before Summer ’18.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Geocode Accuracy</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The level of accuracy of a location’s geographical coordinates compared with its
            physical address. A geocoding service typically provides this value based on the
            address’s latitude and longitude coordinates.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Grand Total</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">(Read Only) The total price of the work order with tax added.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Is Closed</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">Indicates whether the work order is closed. Use this field to report on closed
            versus open work orders.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Last Modified Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The date when the work order was last modified.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Last Viewed Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The date when the work order was last viewed.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Latitude</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">Used with Longitude to specify the precise geolocation of the address where the
            work order is completed. Acceptable values are numbers between –90 and 90 with up to
            15 decimal places.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Line Items</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">(Read Only) The number of work order line items on the work order.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Location</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The location associated with the work order. For example, a work site.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Longitude</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">Used with Latitude to specify the precise geolocation of the address where the
            work order is completed. Acceptable values are numbers between –180 and 180 with up to
            15 decimal places. </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Maintenance Plan</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The maintenance plan associated with the work order. When the work order is
            auto-generated from a maintenance plan, this field automatically lists the related
            plan.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Maintenance Work Rule Id </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">(Read Only) ID of the maintenance work rule if the work order or work order line
            item was created by a maintenance plan. If created by the One Work Order Line Item per
            Asset option on the maintenance plan, the field is populated only on the work order
            line item.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Milestone Status</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">A milestone is a step in an entitlement process. It can have one of three
            statuses: Compliant, Open Violation, and Closed Violation. If an entitlement process
            applies to a work order, this field appears. </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Milestone Status Icon</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">
            <p>An icon that corresponds to the milestone status. </p>
            <ul>
              <li><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/checkmark.png" alt="Milestone completed icon"></span> Compliant</li>

              <li><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/casemilestone_isviolated.png" alt="Milestone open violation icon"></span> Open Violation</li>

              <li><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/closedviolation.png" alt="Closed violation icon"></span> Closed Violation</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Minimum Crew Size</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">
            <p>The minimum crew size allowed for a crew assigned to the work order. </p>
            <p style="margin-bottom:0;">If you’re
              not using the Field Service managed package, this field serves as a suggestion
              rather than a rule. If you’re using the managed package, the scheduling optimizer
              counts the number of service crew members on a service crew to determine whether it
              fits a work order’s minimum crew size requirement.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Owner</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The work order’s assigned owner.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Parent Work Order</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The work order’s parent work order, if it has one. View, create, and delete a
            work order’s child work orders in the Child Work Orders related list.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Postal Code</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The postal code where the work order is completed. Maximum length is 20
            characters.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Post-Work Summary</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The summary of a completed work order that’s either entered manually, or, if
            using Agentforce, the summary can be created by the AI agent.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Pre-Work Brief Prompt Template ID</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The ID of the activated Pre-Work Brief prompt template.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Price Book</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The price book associated with the work order. Adding a price book to the work
            order lets you assign different price book entries (products) to the work order’s line
            items. This field is only available if products are enabled.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Priority</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">
            <p>The priority of the work order. The picklist includes the following values, which
              can be customized:</p>
            <ul>
              <li>Low</li>

              <li>Medium</li>

              <li>High</li>

              <li>Critical</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Product Service Campaign</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The product service campaign associated with the work order.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Product Service Campaign Item</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The product service campaign item associated with the work order.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Recommended Crew Size</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The recommended number of people on the service crew assigned to the work
            order.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Record Type</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The record type associated with the work type.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Return Order</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The return order associated with the work order.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Return Order Line Item</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The return order line item associated with the work order.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Root Work Order</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">(Read Only) The top-level work order in a work order hierarchy. Depending on
            where a work order lies in the hierarchy, its root can be the same as its
            parent.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Service Appointment Count</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The number of service appointments on the work order.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Service Contract</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The service contract associated with the work order.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Service Report Language</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">
            <p>The language used for all service reports and service report previews created for
              the work order, its service appointments, and its work order line items and their
              service appointments. If the field is blank, service reports are generated in the
              default language in Salesforce of the person creating the report.</p>
            <p style="margin-bottom:0;">To appear as an
              option in the Service Report Language field, a language must be set up in
              Translation Workbench or be one of the Salesforce 18 <a href="https://help.salesforce.com/articleView?id=faq_getstart_what_languages_does.htm&amp;type=5&amp;language=en_US" target="_blank">fully supported languages</a>. Service report
              field names are translated, but rich text field names, service report section names,
              and text field values such as service notes aren’t translated.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Service Report Template</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">
            <p>The service report template that the work order’s service reports uses.</p>
            <p dir="ltr">If you don’t specify a service report template on a work order, it uses
              the service report template listed on its work type. If the work type doesn’t list a
              template or no work type is specified, the work order uses the default service
              report template.</p>
            <p style="margin-bottom:0;">This field stays blank unless you update it on the work
              order. So to find out which template the work order’s service reports uses, check
              its work type.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Service Territory</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The service territory where the work order is taking place.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Start Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">
            <p>The date when the work order goes into effect. This field is blank unless you set
              up automation to populate it. See the example for a workflow rule that configures this
              field.</p>
            <p style="margin-bottom:0;">The Start Date and End Date fields are blank by default, but you can set up
              workflow rules to configure them. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">State</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The state where the work order is completed. Maximum length is 80
            characters.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Status</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">
            <p>The status of the work order. The picklist includes the following values, which
              can be customized:</p>
            <ul>
              <li>New—Work order was created, but there hasn’t yet been any activity.</li>

              <li>In Progress—Work has begun.</li>

              <li>On Hold—Work is paused.</li>

              <li>Completed—Work is complete.</li>

              <li>Cannot Complete—Work couldn’t be completed.</li>

              <li>Closed—All work and associated activity is complete.</li>

              <li>Canceled—Work is canceled, typically before any work began.</li>

            </ul>
            <p style="margin-bottom:0;">Changing a work order’s status doesn’t affect the status of its work order line
              items or associated service appointments.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Status Category</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">
            <p>The category that each status value falls into. The Status Category field has
              eight default values: seven values that are identical to the default Status values,
              and a None value for statuses without a status category.</p>
            <p style="margin-bottom:0;">If you create custom Status
              values, you must indicate which category it belongs to. For example, if you create a
              Waiting for Response value, you can decide that it belongs in the On Hold
              category.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Stopped</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">Indicates that the milestone countdown has been paused.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Stopped Since</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The time the milestone countdown was paused.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Street</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The street number and name where the work order is completed.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Subject</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The subject of the work order. Describe the nature and purpose of the job to be
            completed. For example: annual on-site well maintenance. The maximum length is 255
            characters.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Subtotal</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">(Read Only) The total of the work order line items’ subtotals before discounts
            and taxes are applied.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Suggested Maintenance Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The suggested date that the work order is completed. When the work order is
            generated from a maintenance plan, this field is automatically populated based on the
            maintenance plan’s settings.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Tax</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The total tax on the work order. For example, in a work order whose total price
            is $100, enter $10 to apply a 10 percent tax. You can enter a number with or without
            the currency symbol and you can use up to two decimal places.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Total Price</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">(Read Only) The total of the work order line items’ price after discounts but
            before tax is added.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Work Order Number</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">An autogenerated number that identifies the work order.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e70 ">Work Type</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35238e73 ">The work type associated with the work order. When a work type is selected, the
            work order automatically inherits the work type’s Duration, Duration Type, and
            required skills.</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Set Up Work Order Management for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_work_order_set_up.htm&release=264.0.0&type=5 "Work orders, which track work to be performed on your customers' products, are the heart of Field Service and Operations. Learn how to create and customize work orders and create time-saving templates called work types.")