---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0fbbf233acacc883bf9d730aa242529fc214eee1b01745449f14c63490263bf
title: Permissions Required for Care Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_care_plan_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_care_plan_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1e37dab59356e04dd45dbb80282f2497b0acb742b59f72be309bfd58006ad7b
description: Care plans are built using multiple objects. So, your users who aren’t admins require various permissions before they can create care plans.
products:
  - Health
release: "264"
---
# Permissions Required for Care Plans

Care plans are built using multiple objects. So, your users who aren’t admins require various permissions before they can create care plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Assign these permissions to users who create care plans .

- Edit access on these objects:
    - Case
    - Problem
    - Goal
    - Task
- Read access on these objects:
    - Care Plan Template
    - Care Plan Template Problem
    - Care Plan Template Goal
    - Care Plan Template Task
- Run Flows
- View Roles and Role Hierarchies