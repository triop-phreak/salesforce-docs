---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45a4edb94e1ea54938d6a3930956f48cdd9033cde7dc54f4e3198799af80c95c
title: MemberObjectSelector Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_memberobjectselector_class_661715.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_memberobjectselector_class_661715.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31af4389727fd16008b656437e431207eb92609af514f4918b2d8478151e4c93
description: Supports writing custom query logic for different member types that are configured in the MultiSite Group Management UI. The default implementation reads the field values configured in CPQ Group Member Type records and uses that to query for member records.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# MemberObjectSelector Class

Supports writing custom query logic for different member types that are configured in the MultiSite Group Management UI. The default implementation reads the field values configured in CPQ Group Member Type records and uses that to query for member records.

## Namespace

vlocity\_cmt

## Interface

MSMemberObjectSelector Interface

## Related Implementations

None

## Usage

This default implementation reads the field values configured in CPQ Group Member Type records and uses that to query for member records. This is used in the Group Management UI through the getUngroupedRecords API.

## Methods

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34672e64">
              <p style="margin-bottom:0;">Method</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34672e69">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d34672e64 ">
              <p style="margin-bottom:0;">
                MemberObjectSelector:getMemberObjects Method
              </p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34672e69 ">
              <p style="margin-bottom:0;">Returns a list of member objects and the total number of
                records.</p>
            </td>
          </tr>
        </tbody>
      </table>