---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22e6e0f182d44d81874c188224075a948912cb0e17eda1a127c1a0c69a45b210
title: Media:SLMRuntime:Guestuser
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_media_slmruntime_guestuser_248941.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_media_slmruntime_guestuser_248941.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eda9b2f6235f5d962de0357b499460d05f523609cf0751db828d01c5c0b2fd45
description: The Media:SLMRuntime:Guestuser sample permission set enables guest users to browse the catalog, and set up an account and payment details for a purchase.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Media:SLMRuntime:Guestuser

The Media:SLMRuntime:Guestuser sample permission set enables guest users to browse the catalog, and set up an account and payment details for a purchase.

## Object Level Access

The following table lists the recommended level of access for the objects that are part of the Media:SLMRuntime:Guestuser permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319463e40">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319463e46">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d319463e40 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d319463e46 ">
              <p style="margin-bottom:0;">Read, Create</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d319463e40 ">
              <p style="margin-bottom:0;">DRBundle__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d319463e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d319463e40 ">
              <p style="margin-bottom:0;">DRMapItem__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d319463e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d319463e40 ">
              <p style="margin-bottom:0;">Payment Method</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d319463e46 ">
              <p style="margin-bottom:0;">Read, Create</p>
            </td>

          </tr>
        </tbody>
      </table>

## Other Access

In addition to object-level access, users of the Media:SLMRuntime:Guestuser permission set also require access to the following:

- Apex Class: MediaCmexAppHandler
- Visualforce Page: vplS360StripePaymentIntegration