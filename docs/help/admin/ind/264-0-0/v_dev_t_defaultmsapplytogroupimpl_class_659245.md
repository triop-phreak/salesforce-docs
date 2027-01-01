---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c73fb0e8a86f464859eeea0c2ce7a4f104d73dbbd55d124f1d84f4d8c4a3a1a
title: DefaultMSApplyToGroupImpl Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_defaultmsapplytogroupimpl_class_659245.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultmsapplytogroupimpl_class_659245.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50725938c096671740e9fc89f3ae0d25c3562166da149a1c4c139657215b5d61
description: Provides a way to customize the experience of the multi-site ApplyToGroup process.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DefaultMSApplyToGroupImpl Class

Provides a way to customize the experience of the multi-site ApplyToGroup process.

## Interface

MSApplyToGroupInterface

## Related Implementations

None

## Usage

This default implementation determines the standard behavior of various methods that are called through the ApplyToGroup process.

## Methods

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d153704e59">
              <p style="margin-bottom:0;">Method</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d153704e65">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d153704e59 ">
              <p style="margin-bottom:0;">

              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153704e65 ">
              <p style="margin-bottom:0;">For each member of a group, returns a Boolean value that determines
                whether a discount should be copied.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d153704e59 ">
              <p style="margin-bottom:0;">

              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153704e65 ">
              <p style="margin-bottom:0;">For each member of a group, returns a Boolean value that determines
                whether a discount reference number should be regenerated or copied
                over.</p>
            </td>

          </tr>
        </tbody>
      </table>