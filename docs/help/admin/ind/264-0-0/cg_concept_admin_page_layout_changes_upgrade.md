---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7c671de918af17b068ed867697929fed2869abb7eb4dc845ab37c7353804dda
title: Page Layout and Field Changes for Upgrade to Major Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_page_layout_changes_upgrade.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_page_layout_changes_upgrade.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de2f6b510347070983090f23d1097bfe9afa4bdb4c2535c86d304a7916839ef8
description: Post upgrade of the managed package, find the list of attribute and picklist value changes to be made for various objects.
products:
  - Consumer Goods
release: "264"
---
# Page Layout and Field Changes for Upgrade to Major Releases

Post upgrade of the managed package, find the list of attribute and picklist value changes to be made for various objects.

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
      </table>

## Context

Useful links with step by step instructions to make the type of changes listed in the table.

- [Find Object Management Settings in Lightning Experience](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_lex.htm&type=5&language=en_US)
- [Add Picklist Values](https://help.salesforce.com/s/articleView?id=platform.fields_picklist_add_values.htm&type=5&language=en_US)
- [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US)
- [Assign Page Layouts to Profiles or Record Types](https://help.salesforce.com/s/articleView?id=platform.layouts_assigning.htm&type=5&language=en_US)
- [Customize Related Lists](https://help.salesforce.com/s/articleView?id=platform.customizing_related_lists.htm&type=5&language=en_US)
- [Add, remove, or create buttons for a list view](https://help.salesforce.com/s/articleView?id=000386168&type=1&language=en_US)
- [Additional Layout Configurations](https://help.salesforce.com/s/articleView?id=ai.search_layout_config.htm&type=5&language=en_US)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important While making page layout changes, if the section mentioned in the table doesn’t exist, you can create a section using [Create a new section in a page layout](https://help.salesforce.com/s/articleView?id=000385416&type=1&language=en_US).

- **[Page Layout and Other Changes for Upgrade to Spring ’26](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_page_layout_changes_upgrade.htm&release=264.0.0&type=5)**  
    Make these page layout, list view button layout, or picklist value changes to upgrade to Spring ’26.
- **[Page Layout and Other Changes for Upgrade to Winter ’26](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_page_layout_changes_upgrade.htm&release=264.0.0&type=5)**  
    Make these page layout, list view button layout, or picklist value changes to upgrade to Winter ’26.
- **[Page Layout and Other Changes for Upgrade to Summer ’25](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_page_layout_changes_upgrade.htm&release=264.0.0&type=5)**  
    Make these page layout, list view button layout, or picklist value changes to upgrade to Summer ’25.
- **[Page Layout and Other Changes for Upgrade to Spring ’25](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_page_layout_changes_upgrade.htm&release=264.0.0&type=5)**  
    Make these page layout, list view button layout, or picklist value changes to upgrade to Spring ’25.
- **[Page Layout and Other Changes for Upgrade to Winter ’25 and Prior](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_page_layout_changes_upgrade.htm&release=264.0.0&type=5)**  
    Make these page layout, list view button layout, or picklist value changes to upgrade to Winter ’25 and prior.

## Page Layout and Other Changes for Upgrade to Spring ’26

Make these page layout, list view button layout, or picklist value changes to upgrade to Spring ’26.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Object</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Layout / Picklist Field</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Change</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Purpose</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="4" style="vertical-align:top;">Page Layout Changes</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Account</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Customer Layout</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">In the Listing Classification related list, in the Buttons section, deselect
                  <strong class="uicontrol">New</strong> from Standard Buttons and select the <strong class="uicontrol">New</strong>
                  button from Custom Buttons.
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Shows the Listing Module as a picklist matching the experience on the Edit page. This
                  change provides a consistent user experience and ensures data accuracy while adding or
                  updating listing classification.</td>

              </tr>
            </tbody>
          </table>

## Page Layout and Other Changes for Upgrade to Winter ’26

Make these page layout, list view button layout, or picklist value changes to upgrade to Winter ’26.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Object</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Layout / Picklist Field</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Change</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Purpose</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="4" style="vertical-align:top;"><strong>Picklist Value Changes</strong></td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>Tour Check</p>
                  <p>Tour Template Tour Check</p>
                  <p style="margin-bottom:0;">Tour Tour Check</p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Check Type</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Add the SafetyCheck picklist value.</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Includes safety checks for tours.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Order Template</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">User Role</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Add the CGCloud_Route_Sales_User picklist value for all listed record types.</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Includes route sales user in the user roles for order.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Order Template</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>Record Types</p>
                  <ul>
                    <li>Cash Document</li>

                    <li>Order Entry</li>

                    <li>Truck Load</li>

                  </ul>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Move the CGCloud_Route_Sales_User picklist value from Available Values to Selected
                  Values for the User Roles picklist.</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Includes route sales user in the user roles for various record types of an order
                  template.</td>

              </tr>
            </tbody>
          </table>

## Page Layout and Other Changes for Upgrade to Summer ’25

Make these page layout, list view button layout, or picklist value changes to upgrade to Summer ’25.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:24.813895781637722%">
              <col style="width:25.0620347394541%">
              <col style="width:25.0620347394541%">
              <col style="width:25.0620347394541%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108141e405">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108141e408">Layout / Picklist Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108141e411">Change</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108141e414">Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="4" style="vertical-align:top;" headers="d108141e405 d108141e408 d108141e411 d108141e414 "><strong>Page Layout Changes</strong></td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e405 ">Order Template</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e408 ">Order Template Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e411 ">Add the Partial payment allowed field to the Document Type / Payment section.</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e414 ">Enables collection of partial payment for a cash delivery.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e405 ">Order Template</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e408 ">Order Template Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e411 ">Add the Purchase number update allowed field to the Document Type / Payment
                  section.</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e414 ">Enables update of purchase number while reviewing a delivery</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e405 ">Tour</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e408 ">Tour Layout Tour Layour Read Only</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e411 ">Add the Vehicle Details Reviewed and End Tour Vehicle Details Reviewed fields to the
                  Truck Check section.</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e414 ">Specifies if the vehicle details are reviewed at the start and end of a tour.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="4" style="vertical-align:top;" headers="d108141e405 d108141e408 d108141e411 d108141e414 "><strong>Picklist Value Changes</strong></td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e405 ">Order Template</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e408 ">User Role</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e411 ">Add the CGCloud_Hybrid_User picklist value for all listed record types.</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e414 ">Includes hybrid user in the user roles for order.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e405 ">Visit Template</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e408 ">User Role</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e411 ">Add the CGCloud_Hybrid_User picklist value.</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e414 ">Includes hybrid user in the user roles for visits.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e405 ">Order Template</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e408 ">
                  <p>Record Types</p>
                  <ul>
                    <li>Cash Document</li>

                    <li>Order Entry</li>

                    <li>Truck Load</li>

                  </ul>
                </td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e411 ">Move the CGCloud_Hybrid_User picklist value from Available Values to Selected Values
                  for the User Roles picklist.</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e414 ">Includes hybrid user in the user roles for various record types of an order
                  template.</td>

              </tr>
            </tbody>
          </table>

## Page Layout and Other Changes for Upgrade to Spring ’25

Make these page layout, list view button layout, or picklist value changes to upgrade to Spring ’25.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108141e582">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108141e585">Layout / Picklist Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108141e588">Change</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108141e591">Purpose of Change</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="4" style="vertical-align:top;" headers="d108141e582 d108141e585 d108141e588 d108141e591 "><strong>Picklist Value Changes</strong></td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e582 ">Order Template</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e585 ">Document Transaction Type</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e588 ">Add the CashInvoice picklist value to the picklist.</td>

                <td data-label="Purpose of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e591 ">Creates an invoice where the driver must collect payment from the customer for
                  this delivery.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e582 ">Order Template</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e585 ">Document Transaction Type</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e588 ">Add the CreditInvoice picklist value to the picklist.</td>

                <td data-label="Purpose of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e591 ">Creates an invoice where no payment collection is required for the
                  delivery.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e582 ">Order Template</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e585 ">Document Type</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e588 ">
                  <p>In Field Dependencies section, for Document Transaction Type picklist, select
                    these values for Delivery document type. </p>
                  <ul>
                    <li>Delivery Credit Invoice</li>

                    <li>Delivery Cash Invoice</li>

                  </ul>
                </td>

                <td data-label="Purpose of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e591 ">Updates the dependent document transaction types for delivery
                  documents.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e582 ">Visit Template</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e585 ">
                  <ul>
                    <li>Start Visit Geolocation Validation</li>

                    <li>Complete Visit Geolocation Validation</li>

                  </ul>
                </td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e588 ">
                  <p>Add these values to the picklist fields. </p>
                  <ul>
                    <li>None</li>

                    <li>Error</li>

                    <li>Warning</li>

                  </ul>
                </td>

                <td data-label="Purpose of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e591 ">Specifies the geofencing validation type when a user starts and completes a
                  visit.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e582 ">Customer Extension</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e585 ">Delivery Document Transaction Type</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e588 ">
                  <p>Add these values to the picklist. </p>
                  <ul>
                    <li>CreditInvoice</li>

                    <li>CashInvoice</li>

                  </ul>
                </td>

                <td data-label="Purpose of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e591 ">Defines the invoice type generated for a delivery documents.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e582 ">Advanced Order</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e585 ">Document Transaction Type</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e588 ">
                  <p>Add these values to the picklist. </p>
                  <ul>
                    <li>CreditInvoice</li>

                    <li>CashInvoice</li>

                  </ul>
                </td>

                <td data-label="Purpose of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e591 ">Defines the invoice type generated for a delivery documents.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e582 ">Signature Attribute</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e585 ">Attribute</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e588 ">Add the TourName value to the picklist field.</td>

                <td data-label="Purpose of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e591 ">
                  <p>Captures the tour name during a signature. </p>
                  <p style="margin-bottom:0;">If the TourName picklist value is
                    present in the Inactive Values section, then activate and move it to the Values
                    section.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e582 ">Visit</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e585 ">Status</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e588 ">Add the In Progress picklist value to the picklist field.</td>

                <td data-label="Purpose of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e591 ">Tracks visits with In Progress status.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="4" style="vertical-align:top;" headers="d108141e582 d108141e585 d108141e588 d108141e591 "><strong>Page Layout Changes</strong></td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e582 ">Visit Template</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e585 ">Visit Template Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e588 ">
                  <p>Add these fields to the Capture Time and Location section. </p>
                  <ul>
                    <li>Location Capture at Cancel</li>

                    <li>Location Capture at Start</li>

                    <li>Location Capture at Complete</li>

                  </ul>
                </td>

                <td data-label="Purpose of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e591 ">Captures the user’s GPS location at various stages in a visit.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e582 ">Visit Template</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e585 ">Visit Template Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e588 ">Add the Capture Proceeding Time field to the Capture Time and Location
                  section.</td>

                <td data-label="Purpose of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e591 ">Captures the start and end time of a visit.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e582 ">Visit Template</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e585 ">Visit Template Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e588 ">Add the Start Visit Required to Check In field to the Visit Start related
                  section.</td>

                <td data-label="Purpose of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e591 ">Indicates whether starting a visit before visit execution is mandatory.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e582 ">Visit Template</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e585 ">Visit Template Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e588 ">Add the Limit to One Visit In Progress field to the Visit Start related
                  section.</td>

                <td data-label="Purpose of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e591 ">Prevents users from executing multiple visits in parallel.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e582 ">Visit Template</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e585 ">Visit Template Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e588 ">Add the Show Read Only Visit Information field to the Visit Start related
                  section.</td>

                <td data-label="Purpose of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e591 ">Specifies whether an information message is shown to indicate that the visit
                  hasn't started.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e582 ">Visit Template</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e585 ">Visit Template Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e588 ">Add the Start Visit Geolocation Validation field to the Visit Start related
                  section.</td>

                <td data-label="Purpose of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e591 ">Sets the geofencing validation type when a user starts a visit.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e582 ">Visit Template</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e585 ">Visit Template Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e588 ">Add the Complete Visit Geolocation Validation field to the General
                  section.</td>

                <td data-label="Purpose of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e591 ">Sets the geofencing validation type when a user completes a visit.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e582 ">Visit</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e585 ">
                  <ul>
                    <li>Call Layout</li>

                    <li>Default Layout</li>

                    <li>Delivery Layout</li>

                  </ul>
                </td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e588 ">
                  <p>Add these fields to the Mobility Details section. </p>
                  <ul>
                    <li>Visit Completed Outside Range</li>

                    <li>Visit Start Outside Range</li>

                  </ul>
                </td>

                <td data-label="Purpose of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e591 ">Indicates whether the visit is started or completed outside the allowed
                  radius.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e582 ">Visit</td>

                <td data-label="Layout / Picklist Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e585 ">
                  <ul>
                    <li>Call Layout</li>

                    <li>Default Layout</li>

                    <li>Delivery Layout</li>

                  </ul>
                </td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e588 ">Add the Start Geolocation field to the Mobility Details section.</td>

                <td data-label="Purpose of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e591 ">Captures the user’s GPS location at the start of a visit.</td>

              </tr>
            </tbody>
          </table>

## Page Layout and Other Changes for Upgrade to Winter ’25 and Prior

Make these page layout, list view button layout, or picklist value changes to upgrade to Winter ’25 and prior.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108141e1003">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108141e1006">Layout / Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108141e1009">Change</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d108141e1003 d108141e1006 d108141e1009 "><strong>Picklist Value Changes</strong></td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Advanced Order</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Document Transaction Type</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>Add these picklist values. </p>
                  <ul>
                    <li>VanSalesCashInvoice</li>

                    <li>VanSalesNoPaymentInvoice</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">User Setting</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Landing Page</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">Add the AdvancedUserCockpit value.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Order Template</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Document Transaction Type</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>Add these values to the picklist.</p>
                  <ul>
                    <li>VanSalesCashInvoice</li>

                    <li>VanSalesNoPaymentInvoice</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Order Template</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Document Type</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>In Field Dependencies section, for Document Transaction Type picklist, select
                    these values for Order Entry document type. </p>
                  <ul>
                    <li>VanSalesCashInvoice</li>

                    <li>VanSalesNoPaymentInvoice</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Customer Extension</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Order Document Transaction Type</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>Add these values to the picklist. </p>
                  <ul>
                    <li>VanSalesCashInvoice</li>

                    <li>VanSalesNoPaymentInvoice</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d108141e1003 d108141e1006 d108141e1009 "><strong>List View Changes</strong></td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Advanced Order</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">List View</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">In the Custom Buttons section, move New Advanced Order from Available Buttons
                  to Selected Button.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Activity</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">List View</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">In the Custom Buttons section, move New Activity from Available Buttons to
                  Selected Buttons.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Activity</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">List View</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">In the Standard Buttons section, deselect New.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Tour</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">List View</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <ul>
                    <li>In the Custom Buttons section, move New Tour via Template from Available
                      Buttons to Selected Buttons.</li>

                    <li>In the Standard Buttons section, deselect New.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d108141e1003 d108141e1006 d108141e1009 "><strong>Page Layout Assignment Changes</strong></td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Asset</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Asset Custom Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">Assign the Asset Custom Layout to CGCloud_User_Profile and System Administrator
                  profiles for Master record type.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d108141e1003 d108141e1006 d108141e1009 "><strong>Page Layout Changes</strong></td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">User Setting</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">User Setting Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <ul>
                    <li>Add Managed Products to the Related list.</li>

                    <li>In the Managed Products related link settings, <ul>
                        <li>Select Add Access, Active, Product, Record Link, and Customer in Selected
                          Fields section.</li>

                        <li>In the Standard Buttons section, deselect New.</li>

                        <li>​​In the Custom Buttons section, add Activate , Deactivate , and New to
                          Selected Buttons.</li>

                      </ul>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">User Setting</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">User Setting Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>Add these fields to the Identification section. </p>
                  <ul>
                    <li>Default Management Type</li>

                    <li>Works On Monday</li>

                    <li>Works On Tuesday</li>

                    <li>Works On Wednesday</li>

                    <li>Works On Thursday</li>

                    <li>Works On Friday</li>

                    <li>Works On Saturday</li>

                    <li>Works On Sunday</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">User Setting</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">User Setting Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">Add the Picture Quality field to the Camera Settings section.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">User Setting</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">User Setting Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">Add the Bluetooth Device field to the External Device Settings section.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">User Setting</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">User Setting Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>Add these fields to the Visit Calendar section. </p>
                  <ul>
                    <li>Initial View</li>

                    <li>Initial Time</li>

                    <li>Default Visit Status</li>

                    <li>Show Agenda Time</li>

                    <li>Show Calendar Week</li>

                    <li>Display Weekend</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">User Setting</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">User Setting Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>Add these fields to the Calendar Map Settings section. </p>
                  <ul>
                    <li>Traffic In Map</li>

                    <li>Route In Map</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">User Setting</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">User Setting Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>Add these fields to the Calculation Settings section. </p>
                  <ul>
                    <li>KPI Subsets</li>

                    <li>Display Considered Promotions Filter</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Order Template</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Order Template Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>Add these fields to the Inventory Settings section.</p>
                  <ul>
                    <li>Consider Inventory</li>

                    <li>Inventory Filter</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Order Template</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Order Template Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>Add these fields to the Miscellaneous Settings section.</p>
                  <ul>
                    <li>Invoice ID Generation</li>

                    <li>Invoice Number Definition</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Order Template</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Order Template Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">Add the Check-Out Type field to the Product Check In / Check Out
                  section.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Sales Organization</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Sales Organization Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">Remove the Clone and Sharing buttons back to Buttons and remove them from the
                  Sales Organization Detail section.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Sales Organization</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Sales Organization Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>Add these fields to the Identification section. </p>
                  <ul>
                    <li>Default Price Type</li>

                    <li>Description</li>

                    <li>Global Sales Org</li>

                    <li>Business Unit</li>

                    <li>Default Price List Type</li>

                    <li>Sales Organization Cluster</li>

                    <li>Distance Unit</li>

                    <li>Geofence Distance</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Sales Organization</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Sales Organization Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>Add these fields to the Address section. </p>
                  <ul>
                    <li>Street</li>

                    <li>No</li>

                    <li>State</li>

                    <li>Fax</li>

                    <li>Country</li>

                    <li>Distance Unit</li>

                    <li>Post Box</li>

                    <li>Zip Code</li>

                    <li>Phone</li>

                    <li>City</li>

                    <li>Email</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Sales Organization</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Sales Organization Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>Add these fields to the Description section. </p>
                  <ul>
                    <li>Description Language 1</li>

                    <li>Description Language 2</li>

                    <li>Description Language 3</li>

                    <li>Description Language 4</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Sales Organization</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Sales Organization Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>Add these fields to the Payment Information section. </p>
                  <ul>
                    <li>TIN</li>

                    <li>Bank</li>

                    <li>IBAN</li>

                    <li>Legal Information</li>

                    <li>Account Number</li>

                    <li>Bank Code</li>

                    <li>BIN</li>

                    <li>SWIFT</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Sales Organization</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Sales Organization Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>Add these fields to the Settings section. </p>
                  <ul>
                    <li>First Week Of Year</li>

                    <li>First Day Of Week</li>

                    <li>Account Product List Type</li>

                    <li>Used Reference Date</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Sales Organization</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Sales Organization Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>Add these fields to the Product List Measures section.</p>
                  <ul>
                    <li> Account Product Measure</li>

                    <li>Weekly Measure Real</li>

                    <li>Daily Measure Real</li>

                    <li>Promotion Measure Result</li>

                    <li>Product Measure</li>

                    <li>Weekly Measure Int</li>

                    <li>Daily Measure Int</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Sales Organization</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Sales Organization Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>Add these fields to the Pricing Units section. </p>
                  <ul>
                    <li>Volume Unit</li>

                    <li>Weight Unit</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Sales Organization</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Sales Organization Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">Add User and Business Years to the related list section.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Sales Organization</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Sales Organization Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>In Quick Actions, override the predefined actions and add these buttons from
                    Mobile &amp; Lightning Actions to the Salesforce Classic Publisher section. </p>
                  <p style="margin-bottom:0;">Edit,
                    Delete, Activate Custom Calendar, Activate Business Year, and Extend Custom
                    Calendar actions in a sequential order.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Sales Organization</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Currency</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">Add NOK and RUB values to the picklist.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Visits</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Call Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>Add these buttons from Mobile and Lightning Actions to the Salesforce Mobile
                    and Lightning Experience Actions section. </p>
                  <ul>
                    <li>View Promotions</li>

                    <li>View Orders</li>

                    <li>View Questions</li>

                    <li>View Surveys</li>

                    <li>View Assets</li>

                    <li>Edit</li>

                    <li>Delete</li>

                    <li>New Order</li>

                    <li>Complete Visits</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Visits</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Read Only</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>Add these components from Mobile and Lightning Actions to the Salesforce Mobile
                    and Lightning Experience Actions section.</p>
                  <ul>
                    <li>View Promotions</li>

                    <li>View Orders</li>

                    <li>View Questions</li>

                    <li>View Surveys</li>

                    <li>View Assets</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Route</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Route Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">Add the Edit Sequence button from Mobile &amp; Lightning Actions to the
                  Salesforce Mobile and Lightning Experience Actions section.</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Route</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Route Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">For the Route Customers related list, in the Standard Buttons section, deselect
                  New .</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Tour</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Tour Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <ul>
                    <li>Add the Edit Sequence and Create Visit buttons from Mobile &amp; Lightning
                      Actions to the Salesforce Mobile and Lightning Experience Actions section.</li>

                    <li>Remove the View Cash and View Inventory buttons from the Salesforce Mobile and
                      Lightning Experience Actions section to the Mobile &amp; Lightning Actions
                      section in Tour Layout.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Tour</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Tour Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>Add these fields to the Time and GPS Tracking section in Tour Detail. </p>
                  <ul>
                    <li>Allow Start Day GPS Tracking</li>

                    <li>Allow Start Day Geofencing</li>

                    <li>Allow End Day Time Tracking</li>

                    <li>Allow End Day GPS Tracking</li>

                    <li>Allow End Day Geofencing</li>

                    <li>Allow Start Day Time Tracking</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Tour</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Tour Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">For the Tour Visits related List section, In the Standard Buttons section,
                  deselect New .</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Tour Template</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Tour Template Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>For the Tour Checks related list: </p>
                  <ul>
                    <li>In the Standard Buttons section, select New . Move</li>

                    <li>New Tour Check from Selected buttons to Available Buttons.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Tour Template</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Tour Template Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>Add these fields to Time and GPS Tracking section. </p>
                  <ul>
                    <li>Allow Start Day Time Tracking</li>

                    <li>Allow Start Day GPS Tracking</li>

                    <li>Allow Start Day Geofencing</li>

                    <li>Allow End Day Time Tracking</li>

                    <li>Allow End Day GPS Tracking</li>

                    <li>Allow End Day Geofencing</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Tour Template</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Tour Template Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>Add these fields to the Tour Configuration section. </p>
                  <ul>
                    <li>Odometer Photo Required</li>

                    <li>Default Tour Visit Duration</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1003 ">Tour Template</td>

                <td data-label="Layout / Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1006 ">Tour Template Layout</td>

                <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d108141e1009 ">
                  <p>Add these fields to the Check-Out Configurations section. </p>
                  <ul>
                    <li>Allow Seal Scanning</li>

                    <li>Creation Platform</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>