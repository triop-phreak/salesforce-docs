---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c280f0508a0d36e0873ec426efc459cbcb55e73331a92d56ad6bc41503543c2e
title: LeftProfileState LWC Card Template (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_leftprofilestate_lwc_card_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_leftprofilestate_lwc_card_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98ecda43a43851e807d7ed096a48af47ccc18cea53161a12004f8d69b47af62f
description: For the managed package runtime, this page contains the LeftProfileState LWC Card Template ReadMe for each Vlocity release.
products:
  - Omnistudio
release: "264"
---
# LeftProfileState LWC Card Template (Managed Package)

For the managed package runtime, this page contains the LeftProfileState LWC Card Template ReadMe for each Vlocity release.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

## Vlocity Insurance and Health Summer '19 and Vlocity CME Fall '19

The _LeftProfileState LWC Card Template_ displays a card state template with account profile information. The layout includes a google map image, up to three data fields, and up to three actions.

## Available LeftProfileState Features

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196867e62">
              <p style="margin-bottom:0;">Feature</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196867e68">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d196867e62 ">
              <p style="margin-bottom:0;">fields</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196867e68 ">
              <p style="margin-bottom:0;">By default, if the first field is not present the string <code>Name</code> is returned. The first data field displays in a row below the google map image. The other two data field display in the same row below the first data field.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d196867e62 ">
              <p style="margin-bottom:0;">actions</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196867e68 ">
              <p style="margin-bottom:0;">Displays first three actions in a row. The remaining actions display in a menu.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d196867e62 ">
              <p style="margin-bottom:0;">session</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196867e68 ">
              <p style="margin-bottom:0;">See Available <em>session</em> Variables on this page.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Available session Variables

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196867e148">
              <p style="margin-bottom:0;">Variable</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196867e154">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d196867e148 ">
              <p style="margin-bottom:0;">APIKEY</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196867e154 ">
              <p style="margin-bottom:0;">Sets the API Key for the google map API to display the location passed to location variable.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d196867e148 ">
              <p style="margin-bottom:0;">location</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196867e154 ">
              <p style="margin-bottom:0;">Defines the location of the account used in the static google map. Pass the address from account <code>{{obj.BillingAddress}}</code>.</p>
            </td>

          </tr>
        </tbody>
      </table>