---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e08ddfee36c026869c08258d7920d0dd9377fbd79ebdc4644a7d1c98f95ebb12
title: DefaultOdinAttributeFormatterImpl Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_defaultodinattributeformatterimpl_class_659470.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultodinattributeformatterimpl_class_659470.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08773ad026016930afbde224132e6af20e24e5fec3e4f02948ed4828f76037ee
description: Formats an input attribute value and returns the formatted value in an output map.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DefaultOdinAttributeFormatterImpl Class

Formats an input attribute value and returns the formatted value in an output map.

## Namespace

vlocity\_cmt

## Interface

OdinAttributeFormatter Interface

## Related Implementations

None

## Usage

This default implementation is used to change the date from GMT format to the user's timezone format. This class is triggered when preparing a submit request payload to be sent to Vlocity Order Management.

## Methods

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117426e64">
              <p style="margin-bottom:0;">Method</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117426e69">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d117426e64 ">
              <p style="margin-bottom:0;">
                DefaultOdinFormatterImpl:getFormattedAttributeValue Method
              </p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d117426e69 ">
              <p style="margin-bottom:0;">Returns an output map with the formatted value of the input
                attribute.</p>
            </td>
          </tr>
        </tbody>
      </table>