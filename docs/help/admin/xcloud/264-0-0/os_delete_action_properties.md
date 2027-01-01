---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7ce743f9d9c2c1ec71a30c9c1d47db1b05d2bbae684abc9be9f6872da1d548c
title: Delete Action Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_delete_action_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_delete_action_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8dfc779f15089a35c2677f4ac3ef3dd9af109f037a08ed02b19b328c59ddad1a
description: For the managed package runtime, this page contains information on Delete Action Properties.
products:
  - Omnistudio
release: "264"
---
# Delete Action Properties (Managed Package)

For the managed package runtime, this page contains information on Delete Action Properties.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d199897e46">
            <p style="margin-bottom:0;"> Property </p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d199897e52">
            <p style="margin-bottom:0;"> Description </p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d199897e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Type</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199897e52 ">
            <p style="margin-bottom:0;">Type of sObject record to delete. For example, Account is a Type of
              sObject.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d199897e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Path to Id</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199897e52 ">
            <p style="margin-bottom:0;">Path to the JSON node that contains the Id or list of Ids of the records to
              delete. Supports merge syntax.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d199897e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">All Or None</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199897e52 ">
            <p style="margin-bottom:0;">When checked, the operation fails if any of the records are not deleted.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d199897e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Entity Is Deleted Message</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199897e52 ">
            <p style="margin-bottom:0;">Message that displays when a record is deleted.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d199897e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Delete Failed Message</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199897e52 ">
            <p style="margin-bottom:0;">Message that displays when the action fails to delete a record.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d199897e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Invalid Id Message</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199897e52 ">
            <p style="margin-bottom:0;">Message that displays when an invalid Id is sent to the Delete Action.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d199897e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Configuration Error Message</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199897e52 ">
            <p style="margin-bottom:0;">Message that displays when the Delete Action has a configuration error.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d199897e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Confirm</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199897e52 ">
            <p style="margin-bottom:0;">Controls whether the modal displays.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d199897e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Confirmation Dialog Message</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199897e52 ">
            <p style="margin-bottom:0;">The Confirmation Modal's message text. The default message text is
              <kbd>Are you sure? This action cannot be undone.</kbd>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d199897e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Confirm Label</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199897e52 ">
            <p style="margin-bottom:0;">Button label for the Confirmation Modal's confirm action.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d199897e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Cancel Label</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199897e52 ">
            <p style="margin-bottom:0;">Button label for the Confirmation Modal's cancel action.</p>
          </td>

        </tr>
      </tbody>
    </table>