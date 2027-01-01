---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7ddfefe43ee3cfded5a1505a445f90eafa0806013058f838fef75bd6a854064
title: Work Order Line Item Fields for Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_work_order_line_item_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_work_order_line_item_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ae991ad36f4ad10892a0283bb35243c916fd959c551fd8469b40ae3f29209ac
description: Work order line items have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.
products:
  - Field Service
release: "264"
---
# Work Order Line Item Fields for Field Service

Work order line items have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142817e70">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142817e73">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Address</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The address of the line item. The line item inherits its address from its parent
            work order, but it can also be updated manually.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Asset</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">
            <p>The asset associated with the line item.</p>
            <p style="margin-bottom:0;">If your org uses hierarchical assets
              (available after Spring ’16), you sometimes want to link a work order’s line items
              with different assets. For this reason, line items don’t automatically inherit their
              parent work order’s asset value.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">City</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The city where the line item is completed. Maximum length is 40
            characters.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Country</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The country where the line item is completed. Maximum length is 80
            characters.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Currency ISO Code</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The ISO code for any currency allowed by the organization. Available only for
            Salesforce orgs with the multicurrency feature enabled.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Description</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The description of the line item. We recommend describing the steps for a user to
            follow to mark the line item Completed.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Discount</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The percent discount to be applied to the line item. You can enter a number with
            or without the percent symbol and you can use up to two decimal places.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Duration</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The estimated time required to complete the line item. Specify the duration unit
            in the Duration Type field.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">DurationInMinutes</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The estimated time required to complete the line item, in minutes. This field is
            for internal use. </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Duration Type</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The unit of the duration: Minutes or Hours.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">End Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The date when the line item is completed.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Geocode Accuracy</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The level of accuracy of a location’s geographical coordinates compared with its
            physical address. A geocoding service typically provides this value based on the
            address’s latitude and longitude coordinates.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Is Closed</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">Indicates whether the line item is closed. Changing the line item’s status to
            Closed causes this checkbox to be selected in the user interface.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Is Generated From Maintenance Plan</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">Identifies whether the work order line item is generated from a maintenance
            plan.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Last Referenced Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The date when the line item was last modified. Its label in the user interface is
            <samp class="parmname">Last Modified Date</samp>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Last Viewed Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The date when the line item was last viewed.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Latitude</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">Used with Longitude to specify the precise geolocation of the address where the
            work order is completed. Acceptable values are numbers between –90 and 90 with up to
            15 decimal places.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Line Item Number</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">An auto-generated number that identifies the line item.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">List Price</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The price of the line item (product) as listed in its corresponding price book
            entry. If a product isn’t specified, the list price defaults to zero. (Read
            only)</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Location</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">A location associated with the work order line item. For example, a work
            site.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Longitude</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">Used with Latitude to specify the precise geolocation of the address where the
            work order is completed. Acceptable values are numbers between –180 and 180 with up to
            15 decimal places. </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Maintenance Plan</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The maintenance plan associated with the work order line item.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Maintenance Work Rule Id </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">(Read Only) ID of the maintenance work rule if the work order or work order line
            item was created by a maintenance plan. If created by the One Work Order Line Item per
            Asset option on the maintenance plan, the field is populated only on the work order
            line item.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Minimum Crew Size</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">
            <p>The minimum crew size allowed for a crew assigned to the line item. </p>
            <p style="margin-bottom:0;">If you’re
              not using the Field Service managed package, this field serves as a suggestion
              rather than a rule. If you’re using the managed package, the scheduling optimizer
              counts the number of service crew members on a service crew to determine whether it
              fits a line item’s minimum crew size requirement.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Order</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The order associated with the line item. For example, you order replacement parts
            before you can complete the line item.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Parent Work Order Line Item</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">
            <p>The line item’s parent line item, if it has one.</p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> View, create, and delete a
                  line item’s child line items in the Child Work Order Line Items related
                  list.</div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Postal Code</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The postal code where the line item is completed. Maximum length is 20
            characters.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Pricebook Entry</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The price book entry (product) associated with the line item. The label in the
            user interface is <samp class="parmname">Product</samp>. This field’s lookup search only
            returns products that are included in the work order’s price book.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Priority</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">
            <p>The priority of the line item. The picklist includes the following values, which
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
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Product</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The product (price book entry) associated with the line item. This field’s lookup
            search only returns products that are included in the parent work order’s price
            book.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Product Service Campaign</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The product service campaign associated with the work order line item.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Product Service Campaign Item</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The product service campaign item associated with the work order line
            item.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Quantity</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The line item’s quantity.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Recommended Crew Size</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The recommended number of people on the service crew assigned to the line
            item.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Return Order</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The return order associated with the work order line item.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Return Order Line Item</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The return order line item associated with the work order line item.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Root Work Order Line Item</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The top-level line item in a line item hierarchy. Depending on where a line item
            lies in the hierarchy, its root can be the same as its parent. (Read only)</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Service Appointment Count</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The number of service appointments on the work order line item.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Service Report Template</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">
            <p>The service report template that the line item’s service reports uses.</p>
            <p dir="ltr">If you don’t specify a service report template on a work order line item,
              it uses the service report template listed on its work type. If the work type
              doesn’t list a template or no work type is specified, the line item uses the default
              service report template.</p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This field stays blank unless you update it on the
                  line item. To find out which template the line item’s service reports uses, check
                  its work type.</div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Service Territory</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The service territory where the line item work is taking place.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Start Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The date when the line item goes into effect.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">State</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The state where the line item is completed. Maximum length is 80
            characters.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Status</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">
            <p>The status of the line item. The picklist includes the following values, which
              can be customized:</p>
            <ul>
              <li>New—Line item was created, but there’s no activity yet.</li>

              <li>In Progress—Work has begun.</li>

              <li>On Hold—Work is paused.</li>

              <li>Completed—Work is complete.</li>

              <li>Cannot Complete—Work couldn’t be completed.</li>

              <li>Closed—All work and associated activity is complete.</li>

              <li>Canceled—Work is canceled, typically before any work began.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Status Category</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">
            <p>
              <span id="fs_work_order_line_item_fields__stat_cat"><a name="fs_work_order_line_item_fields__stat_cat"><!-- --></a>The category that each status value falls into. The Status Category
                field has eight default values: seven values that are identical to the default
                Status values, and a None value for statuses without a status category.</span>
            </p>
            <p>
              <span id="fs_work_order_line_item_fields__stat_cat_2"><a name="fs_work_order_line_item_fields__stat_cat_2"><!-- --></a>If you create custom Status values, you must indicate which
                category it belongs to. For example, if you create a Waiting for Response value,
                you can decide that it belongs in the On Hold category.</span>
            </p>
            <p style="margin-bottom:0;">To learn which processes reference Status Category, see <a href="https://help.salesforce.com/s/articleView?id=service.fs_status_categories.htm&amp;release=264.0.0&amp;type=5" title="Service appointments, work orders, and work order line items have two status-related fields—Status and Status Category—which come with the same standard values. Status categories, which are referenced in many field service processes, allow you to use custom status values while maintaining a consistent work classification for tracking, reporting, and business process management.">How are Status Categories Used?</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Street</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The street number and name where the line item is completed.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Subject</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The line item’s subject. For example, Tire Check.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Subtotal</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The line item’s unit price multiplied by the quantity. (Read only)</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Suggested Maintenance Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">Date when maintenance work is planned.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Total Price</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The line item’s subtotal with discounts applied. (Read only)</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Unit Price</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">By default, the unit price for a line item is the product’s list price from the
            price book, but you can change it.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Work Order</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The parent work order of the line item. Because work order line items must be
            associated with a work order, this field is required.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Work Order Line Item Number</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">An autogenerated number that identifies the work order line item.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e70 ">Work Type</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142817e73 ">The work type associated with the line item. When a work type is selected, the
            work order line item automatically inherits the work type’s Duration, Duration Type,
            and required skills.</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Set Up Work Order Management for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_work_order_set_up.htm&release=264.0.0&type=5 "Work orders, which track work to be performed on your customers' products, are the heart of Field Service and Operations. Learn how to create and customize work orders and create time-saving templates called work types.")