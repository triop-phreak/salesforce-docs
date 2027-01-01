---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 029cd76c76f1804581ec0b2429e51870094eedc5739a34e8f5e9c67ae528a362
title: DMO Mappings for Reengagement Trigger
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_dmo_mappings_reengagement_trigger.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_dmo_mappings_reengagement_trigger.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d50ede34d14a4a69869735ef438ec66a2b66d737795b1cd6229a3c63d7543eb4
description: For the reengagement trigger, map profile, engagement, and contact point DMOs with your customer data.
products:
  - Marketing
release: "264"
---
# DMO Mappings for Reengagement Trigger

For the reengagement trigger, map profile, engagement, and contact point DMOs with your customer data.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

This table lists all the DMOs to be mapped for the reengagement trigger.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95369e53">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95369e56">Data Model Object (DMO)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95369e59">Required Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d95369e53 ">Profile</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d95369e56 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-individual-dmo.html" target="_blank">Individual DMO</a>
              (<code>ssot__Individual__dlm</code>)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d95369e59 ">
              <ul>
                <li>First Name (<code>ssot__FirstName__c</code>)</li>

                <li>Last Name (<code>ssot__LastName__c</code>)</li>

                <li>Individual ID (<code>ssot__Id__c</code>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d95369e53 ">Engagement</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d95369e56 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-sales-order-dmo.html" target="_blank">Sales Order DMO</a>
              (<code>ssot__SalesOrder__dlm</code>)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d95369e59 ">
              <ul>
                <li>Sold To Customer (<code>ssot__SoldToCustomerId__c</code>)</li>

                <li>Order Start Date (<code>ssot__OrderStartDate__c</code>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d95369e53 ">Engagement</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d95369e56 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-product-browse-engagement-dmo.html" target="_blank">Product Browse Engagement DMO</a>
              (<code>ssot__ProductBrowseEngagement__dlm</code>)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d95369e59 ">
              <ul>
                <li>Engagement Date Time (<code>ssot__EngagementDateTm__c</code>)</li>

                <li>Individual (<code>ssot__IndividualId__c</code>)</li>

                <li>Device Locale (<code>ssot__DeviceLocaleId__c</code>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d95369e53 ">Contact Point</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d95369e56 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-contact-point-email-dmo.html" target="_blank">Contact Point Email DMO</a>
              (<code>ssot__ContactPointEmail__dlm</code>) (when the channel is
              selected)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d95369e59 ">
              <ul>
                <li>Email Address (<code>ssot__EmailAddress__c</code>)</li>

                <li>Party (<code>ssot__PartyId__c</code>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d95369e53 ">Contact Point</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d95369e56 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-contact-point-phone-dmo.html" target="_blank">Contact Point Phone DMO</a>
              (<code>ssot__ContactPointPhone__dlm</code>) (when the channel is
              selected)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d95369e59 ">
              <ul>
                <li>Telephone Number (<code>ssot__TelephoneNumber__c</code>)</li>

                <li>Party (<code>ssot__PartyId__c</code>)</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>