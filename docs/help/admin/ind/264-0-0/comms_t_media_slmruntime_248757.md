---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81bf2615779c78365a1ab756f466a86796cbbaaf3ddd7cb9b4c49b2f59682e30
title: Media:SLMRuntime
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_media_slmruntime_248757.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_media_slmruntime_248757.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac421a6a22e5c6d1479158d77327d9874cb2d6f2669c2a4220b6615236536a12
description: The Media:SLMRuntime sample permission set enables a logged in user to purchase packaged and add-ons, apply promotions, and make payments for purchases.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Media:SLMRuntime

The Media:SLMRuntime sample permission set enables a logged in user to purchase packaged and add-ons, apply promotions, and make payments for purchases.

## Object Level Access

The following table lists the recommended levels of access for the objects that are part of the Media:SLMRuntime permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d187886e40">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d187886e46">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d187886e40 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d187886e46 ">
              <p style="margin-bottom:0;">Read, Update</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d187886e40 ">
              <p style="margin-bottom:0;">Address</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d187886e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d187886e40 ">
              <p style="margin-bottom:0;">Cases</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d187886e46 ">
              <p style="margin-bottom:0;">Read, Create</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d187886e40 ">
              <p style="margin-bottom:0;">Contact</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d187886e46 ">
              <p style="margin-bottom:0;">Read, Update, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d187886e40 ">
              <p style="margin-bottom:0;">DRBundle__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d187886e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d187886e40 ">
              <p style="margin-bottom:0;">DRMapItem__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d187886e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d187886e40 ">
              <p style="margin-bottom:0;">Payment Method</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d187886e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Delete</p>
            </td>

          </tr>
        </tbody>
      </table>

## Other Access

In addition to object-level access, users of the Media:SLMRuntime permission set also require access to the following:

- Apex Class: MediaCmexAppHandler
- Visualforce Page: vpls360StripePaymentIntegration