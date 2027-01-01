---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ace5c73c07d158b144e47fc3a2b815d4d3b832286e59ab4e1158c997a7e466c
title: Loyalty Management Standard Object Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_limits_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_limits_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ce3d003625ed11535b135fc81f836a063e8f9c91f99c7cc3683607c168743f8
description: The Loyalty Management data model comes with a set of objects and fields to manage information related to loyalty programs, rewards, members, and member activities. The objects and fields available in your org depend on the features included with your Loyalty Management license. Most of the objects can be customized and extended based on your company's requirements but there are a few objects that either can't be customized have restricted customization options.
products:
  - Loyalty Management
release: "264"
---
# Loyalty Management Standard Object Access

The Loyalty Management data model comes with a set of objects and fields to manage information related to loyalty programs, rewards, members, and member activities. The objects and fields available in your org depend on the features included with your Loyalty Management license. Most of the objects can be customized and extended based on your company's requirements but there are a few objects that either can't be customized have restricted customization options.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38233e42">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38233e45">Available in Object Manager</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38233e48">Customizable</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38233e51">Available From App Launcher</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e42 ">Loyalty Aggregated Point Expiration Ledger</td>

            <td data-label="Available in Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e45 ">No</td>

            <td data-label="Customizable" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e48 ">No</td>

            <td data-label="Available From App Launcher" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e51 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e42 ">Loyalty Ledger</td>

            <td data-label="Available in Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e45 ">Yes</td>

            <td data-label="Customizable" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e48 ">
              <p>Limited customizations available:</p>
              <ul>
                <li>Custom page layouts</li>

                <li>Custom Lightning record pages</li>

                <li>Custom compact layouts</li>

              </ul>
            </td>

            <td data-label="Available From App Launcher" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e51 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e42 ">Traceability Loyalty Ledger</td>

            <td data-label="Available in Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e45 ">No</td>

            <td data-label="Customizable" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e48 ">No</td>

            <td data-label="Available From App Launcher" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e51 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e42 ">Loyalty Program Member Promotions Eligibility View</td>

            <td data-label="Available in Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e45 ">No</td>

            <td data-label="Customizable" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e48 ">No</td>

            <td data-label="Available From App Launcher" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e51 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e42 ">Promotion Rule Template</td>

            <td data-label="Available in Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e45 ">No</td>

            <td data-label="Customizable" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e48 ">No</td>

            <td data-label="Available From App Launcher" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e51 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e42 ">Promotion Party Usage</td>

            <td data-label="Available in Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e45 ">Yes</td>

            <td data-label="Customizable" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e48 ">Yes</td>

            <td data-label="Available From App Launcher" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e51 ">Yes with Global Promotions Management</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e42 ">Transaction Journal</td>

            <td data-label="Available in Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e45 ">Yes</td>

            <td data-label="Customizable" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e48 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">Up to 50 custom fields can be added.</p>
            </td>

            <td data-label="Available From App Launcher" class="slds-cell-wrap" style="vertical-align:top;" headers="d38233e51 ">Yes</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Loyalty Management Developer Guide_: Loyalty Management Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/loyalty_api_overview.htm)