---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f098519f7185b180fc398a84022326021b3bce451cfed033ac33393f7ae51ff
title: GMV
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_analytic_reports_gmv.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_analytic_reports_gmv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d601ddb29550a6819e64dff3616638b83452a7cd1349f7fc3f8e9d0bc6dd0634
description: GMV is reportable in US dollars and is defined as the total dollar value of all transactions for goods and services in a calendar month generated through Salesforce B2C Commerce, after application of all applicable shopping cart discounts and promotions identified by the customer as part of the transaction. GMV includes all transactions regardless of order and shipping status. Shipping and handling charges and taxes, when identified by the customer as part of the transaction within the B2C Commerce, are excluded from GMV.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# GMV

GMV is reportable in US dollars and is defined as the total dollar value of all transactions for goods and services in a calendar month generated through Salesforce B2C Commerce, after application of all applicable shopping cart discounts and promotions identified by the customer as part of the transaction. GMV includes all transactions regardless of order and shipping status. Shipping and handling charges and taxes, when identified by the customer as part of the transaction within the B2C Commerce, are excluded from GMV.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note See Taxation Impact On Subscription Fees to understand how tax calculations can significantly impact the B2C Commerce subscription fees that you pay.

Some of the considerations taken into computing a bill based on GMV include:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91659e40">Concept</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91659e43">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Concept" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e40 ">Request</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e43 ">An HTTP request to B2C Commerce from an external system.</td>

        </tr>
        <tr class="">
          <td data-label="Concept" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e40 ">Order total</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e43 ">The total value of the order at order placement. If the order is changed in
            any way on the back end, B2C Commerce order analytics aren’t affected.</td>

        </tr>
        <tr class="">
          <td data-label="Concept" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e40 ">Visit start time</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e43 ">The time the visit begins.</td>

        </tr>
        <tr class="">
          <td data-label="Concept" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e40 ">Time Zones</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e43 ">The data provided in this report is calculated at a 0 timezone offset
            (Greenwich Mean Time (GMT)) because that is the standard offset B2C Commerce
            uses for all billing, regardless of customer, to ensure consistency. Thus,
            select start dates, but not start or end times.</td>

        </tr>
        <tr class="">
          <td data-label="Concept" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e40 ">Sales total</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e43 ">The amount of sales your site processes on a monthly basis.</td>

        </tr>
        <tr class="">
          <td data-label="Concept" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e40 ">Minimum</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e43 ">The minimum billing due.</td>

        </tr>
        <tr class="">
          <td data-label="Concept" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e40 ">Order origination</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e43 ">
            <p>Assign values during basket creation that specify an order's creation
              source, such as its business type or channel.</p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                  <p>Developer documentation and reference materials are available in English
                    only. Refer to the English-language Infocenter to access this
                    information.</p>
                </div>
              </div>
            </div>
          </td>

        </tr>
      </tbody>
    </table>

## GMV Reports

Business Manager provides four types of GMV reports in .csv format, which can be easily extracted to a spreadsheet for further sorting:

- Order journal
- GMV report per month
- GMV report per day
- GMV per order

See [Create and Download a GMV Report](https://help.salesforce.com/s/articleView?id=cc.b2c_running_a_gmv_report.htm&release=264.0.0&type=5 "Create a Gross Merchandise Value (GMV) report for B2C Commerce in Business Manager. Select from four report types: Order Journal, GMV Report per Month, GMV Report per Day, and GMV per Order. B2C Commerce also automatically generates daily and monthly GMV reports on production instances. You can download a report you create or an auto-generated report to a comma-separated values (CSV) file that you can import into a spreadsheet.").

The following tables list the fields that appear in each report.

Order Journal Report

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91659e176">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91659e179">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e176 ">POSITION</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e179 ">Orders the line items as steps within the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e176 ">ACTION</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e179 ">The action represented by the transaction. CREATE is the most common
              action.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e176 ">SOURCE</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e179 ">Where the action originated from. STOREFRONT is the most common
              source.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e176 ">TIMESTAMP</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e179 ">The time of the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e176 ">ORGANIZATIONID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e179 ">The B2C Commerce organization ID, typically SITES.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e176 ">SITEID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e179 ">The Site ID, typically the name of the site, for example,
              <em>customers.</em>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e176 ">ORDERID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e179 ">The order ID. All line items in a transaction have the same order
              ID.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e176 ">ITEMTYPE</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e179 ">The type of transaction for the line item. For example, PRODUCT (for a
              product line item), SHIPPING (for a shipping charge or adjustment), or
              ADJUSTMENT (for a discount).</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e176 ">ITEMID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e179 ">The item ID, which is assigned (for example, 7.27474E+11) or
              STANDARD_SHIPPING, PRODUCT - PERCENTAGE, ORDER - AMOUNT, SHIPPING -
              FREE.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e176 ">DESCRIPTION</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e179 ">Line item description. This can be a product (for example, Morris, Kacey
              or Banquo), a discount (for example, FALL4SLE, FSNOTHRE or FREESHP), or a
              shipping charge (for example, STANDARD_SHIPPING).</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e176 ">LINEITEMCOMMENT</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e179 ">Comments about a line item. For example, "final sale".</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e176 ">CURRENCY</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e179 ">Site currency, for example USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e176 ">BEFOREQUANTITY</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e179 ">Quantity before the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e176 ">BEFOREUNITPRICE</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e179 ">Unit price before the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e176 ">BEFORETOTALPRICE</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e179 ">Total price before the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e176 ">BEFORETAX</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e179 ">Tax before the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e176 ">AFTERQUANTITY</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e179 ">Quantity after the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e176 ">AFTERUNITPRICE</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e179 ">Unit price after the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e176 ">AFTERTOTALPRICE</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e179 ">Total price after the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e176 ">BUSINESSTYPE</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e179 ">
              <p>B2B or B2C </p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                    <p>Developer documentation and reference materials are available in
                      English only. Refer to the English-language Infocenter to access this
                      information.</p>
                  </div>
                </div>
              </div>
              <p style="margin-bottom:0;">See Order Organization Attributes.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e176 ">CHANNELTYPE</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e179 ">
              <p>Storefront, Call Center, Data Security Standard (DSS), Marketplace, or
                Store</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                    <p>Developer documentation and reference materials are available in
                      English only. Refer to the English-language Infocenter to access this
                      information.</p>
                  </div>
                </div>
              </div>
              <p style="margin-bottom:0;">See Order Organization Attributes.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e176 ">AFTERTAX</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e179 ">
              <p>Tax after the transaction.</p>
              <p style="margin-bottom:0;">See Managing Site Taxes to learn how to configure taxes in B2C
                Commerce.</p>
            </td>

          </tr>
        </tbody>
      </table>

GMV-Per-Month Report

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91659e436">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91659e439">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e436 ">SITEID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e439 ">The Site ID, typically the name of the site, for example,
              customers.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e436 ">CURRENCY</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e439 ">Site currency, for example USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e436 ">MONTH</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e439 ">The reported month.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e436 ">SOURCE</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e439 ">Where the action originated from. STOREFRONT is the most common source.
              Another example is CALL CENTER.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e436 ">ACTION</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e439 ">The action represented by the transaction. CREATE is the most common
              action.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e436 ">TRANSACTIONS</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e439 ">The transactions included in the action.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e436 ">ITEMTYPE</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e439 ">The type of transaction for the line item. For example, PRODUCT (for a
              product line item), SHIPPING (for a shipping charge or adjustment) or
              ADJUSTMENT (for a discount).</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e436 ">ITEMQTY</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e439 ">The number of items in the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e436 ">TOTAL</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e439 ">Total price of the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e436 ">TAX</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e439 ">
              <p>Total tax of the transaction.</p>
              <p style="margin-bottom:0;">See Managing Site Taxes to learn how to configure taxes in B2C
                Commerce.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e436 ">BEFOREITEMQTY</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e439 ">Quantity before the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e436 ">BEFORETOTAL</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e439 ">Total before the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e436 ">BEFORETAX</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e439 ">Tax before the transaction.</td>

          </tr>
        </tbody>
      </table>

GMV-Per-Day Report

The math used for this report is _PRODUCT+ADJUSTMENT of the AFTERTOTALPRICE._ B2C Commerce bills for the _AFTERTOTALPRICE_ of all line items except shipping. This report is used as the basis for B2C Commerce billing reports.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91659e597">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91659e600">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e597 ">SITEID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e600 ">The Site ID, typically the name of the site, for example,
              <em>easyspirit.</em>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e597 ">CURRENCY</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e600 ">Site currency, for example USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e597 ">DAY</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e600 ">The reported day.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e597 ">SOURCE</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e600 ">Where the action originated from. STOREFRONT is the most common source.
              Another example is CALL CENTER.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e597 ">ACTIONS</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e600 ">The action represented by the transaction. CREATE is the most common
              action.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e597 ">TRANSACTIONS</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e600 ">The transactions included in the action.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e597 ">ITEMTYPE</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e600 ">The type of transaction for the line item. For example, PRODUCT (for a
              product line item), SHIPPING (for a shipping charge or adjustment) or
              ADJUSTMENT (for a discount).</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e597 ">ITEMQTY</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e600 ">The number of items in the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e597 ">TOTAL</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e600 ">Total price of the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e597 ">TAX</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e600 ">
              <p>Total tax of the transaction.</p>
              <p style="margin-bottom:0;">See Managing Site Taxes to learn how to configure taxes in B2C
                Commerce.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e597 ">BEFOREITEMQTY</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e600 ">Quantity before the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e597 ">BEFORETOTAL</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e600 ">Total before the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e597 ">BEFORETAX</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e600 ">Tax before the transaction.</td>

          </tr>
        </tbody>
      </table>

GVM-Per-Order Report

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91659e751">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91659e754">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e751 ">SITEID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e754 ">The Site ID, typically the name of the site, for example,
              <em>customers.</em>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e751 ">CURRENCY</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e754 ">Site currency, for example USD.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e751 ">TIME</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e754 ">The time of the reported order.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e751 ">SOURCE</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e754 ">Where the action originated from. STOREFRONT is the most common source.
              Another example is CALL CENTER.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e751 ">ACTION</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e754 ">The action represented by the transaction. CREATE is the most common
              action.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e751 ">ORDERID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e754 ">The ID of the order.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e751 ">ITEMTYPE</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e754 ">The type of transaction for the line item. For example, PRODUCT (for a
              product line item), SHIPPING (for a shipping charge or adjustment) or
              ADJUSTMENT (for a discount).</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e751 ">ITEMQTY</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e754 ">The number of items in the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e751 ">TOTAL</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e754 ">Total price of the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e751 ">TAX</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e754 ">
              <p>Total tax of the transaction.</p>
              <p style="margin-bottom:0;">See Managing Site Taxes to learn how to configure taxes in B2C
                Commerce.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e751 ">BEFOREITEMQTY</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e754 ">Quantity before the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e751 ">BEFORETOTAL</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e754 ">Total before the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e751 ">BEFORETAX</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91659e754 ">Tax before the transaction.</td>

          </tr>
        </tbody>
      </table>

If a column is empty, it means that the information wasn’t available.

## Frequently Asked Questions

Q: Are order modifications taken into account after order placement?

A: No. B2C Commerce Analytics doesn't take into account any modifications made after order placement. All changes made to the order total on the back end have no effect on the order total used in calculating billing.

Q: Does GMV include orders not yet shipped?

A: Yes. GMV includes all orders placed during the billing period, regardless of order and shipping status.

Q: Are back-ordered items included in GMV billing?

A: Yes. GMV includes all sales transactions regardless of order and shipping status. As soon as the customer places the order, it appears in the billing analytics, regardless of whether any product has actually shipped to the customer.