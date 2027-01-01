---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afe166cb3116a4ebd009c91913f36f1fe684adfc37ed79b20fea6826b5a01947
title: EnergyRuntimeServiceSFS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_energyruntimeservicesfs_246370.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_energyruntimeservicesfs_246370.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa5485dd9bff1090ff799189d4ee822ecb836948ca6422f03092d5af6f83a85b
description: Enables the SFS Contractor job functions such as managing field service appointments. This permission set is assigned to the Service Agent or Service Administrator persona along with the standard Salesforce Field Service permission sets.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# EnergyRuntimeServiceSFS

Enables the SFS Contractor job functions such as managing field service appointments. This permission set is assigned to the Service Agent or Service Administrator persona along with the standard Salesforce Field Service permission sets.

## Object Access

The table lists the recommended level of access for the objects that are part of the EnergyRuntimeServiceSFS permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d81415e40">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d81415e46">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d81415e40 ">
              <p style="margin-bottom:0;">Entitlement</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d81415e46 ">
              <p style="margin-bottom:0;">Read, Create, Update</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

This permission set has View All Records, Modify All Records for the objects:

- Service Appointment
- Service Territory,
- Work Order
- Work Type

The Visiting Hours field in the WorkOrders Object has read and write access.

See Also: [Salesforce Field Service permission sets](https://help.salesforce.com/s/articleView?id=service.pfs_get_started.htm&type=5&language=en_US)