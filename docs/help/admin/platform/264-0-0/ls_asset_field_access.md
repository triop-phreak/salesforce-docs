---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01ca048d422b97cc7a2d7e735a17be7a08a4891c8b3cfe52c056eec6d8110f62
title: Provide User Profile Access to the Asset Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_asset_field_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_asset_field_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9730fb5b753f05a07e3356b518aba496892d4038abe2fc09310b47995d63635e
description: Grant field-level access to the Asset field on Service Resource to allow users to create or manage resources in Salesforce Scheduler.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Provide User Profile Access to the Asset Field

Grant field-level access to the Asset field on Service Resource to allow users to create or manage resources in Salesforce Scheduler.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Salesforce Scheduler is available for an extra cost in Lightning Experience.</p>
              <p style="margin-bottom:0;">Asset Scheduling is available for an extra cost in Lightning Experience.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td>

          </tr>
        </tbody>
      </table>

1. From Setup, open **Object Manager**.
2. Select **Service Resource**.
3. Select **Fields & Relationships**.
4. Select **Asset**.
5. Click**Set Field-Level Security**.
6. Select the **Visible** checkbox for all profiles that create or manage asset resources in Salesforce Scheduler, including the System Admin profile.
7. Save your changes.