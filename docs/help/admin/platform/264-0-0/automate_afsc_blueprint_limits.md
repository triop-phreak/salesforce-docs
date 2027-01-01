---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1df7334b35a9ad895b4c0ca56a26af115b85877784067e87691996858688f4c9
title: Blueprint Limits in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_blueprint_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprint_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f87f9887e8b175cca93b0ec2bfd4e1660b832e632177f600970d064cb883777
description: Blueprints have limits on the number of tasks, fields, and form items they can contain. These limits help you avoid the performance issues that come with oversized blueprints.
products:
  - Cross Cloud
release: "264"
---
# Blueprint Limits in Regrello

Blueprints have limits on the number of tasks, fields, and form items they can contain. These limits help you avoid the performance issues that come with oversized blueprints.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d36971e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d36971e37 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## How Blueprint Limits Work

As you build a blueprint, Regrello checks it against a set of limits. If a blueprint exceeds a limit, a warning banner appears that identifies which limits were exceeded, on which tasks or forms, and by how much. Until the blueprint is back within all limits, you can't publish a draft blueprint or create workflows from it.

You can keep editing a blueprint that exceeds a limit. Only publishing and workflow creation are blocked. To see why an option is disabled, point to it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note Blueprint limits apply only to draft and published blueprints. Workflows that are already running aren't affected.

## Resolve an Exceeded Limit

To bring a blueprint back within its limits, reduce the number of tasks, fields, or form items that the banner identifies. If your blueprint is too large to fit within the limits, split it across linked blueprints. Linked child blueprints don't count toward the parent blueprint's limits. Each blueprint is evaluated independently, so you can use linked blueprints to break large blueprints into smaller components without hitting limits. For more information, see [Build Complex Processes with Linked Blueprints in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_linked.htm&release=264.0.0&type=5 "Build complex, multi-stage processes by linking multiple blueprints together in Regrello. Reuse existing blueprints as building blocks so one workflow can automatically trigger and track another as part of a larger operation.").

## Blueprint Limit Values

These limits apply to each blueprint.

 
| Limit | Value |
| --- | --- |
| Total tasks per blueprint | 150 |
| Automation tasks per blueprint | 50 |
| Total fields per blueprint | 1,000 |
| Items per form (including the intake form) | 500 |

For all entitlements and limits, see [Entitlements and Limits for Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_entitlements_limits.htm&release=264.0.0&type=5 "View entitlements and limits for Regrello licenses.").

#### See Also

- [Publish a Blueprint in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_publish.htm&release=264.0.0&type=5 "Publish a blueprint to make it available for others to use in Regrello.")
- [Create an Automation Template with a Blueprint in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_blueprint.htm&release=264.0.0&type=5 "Use AI to generate a blueprint by describing your process and optionally uploading supporting documents. You can also build a blueprint from scratch or import one from another workspace. Anyone with the Creator role can generate blueprints in Regrello.")
- [Entitlements and Limits for Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_entitlements_limits.htm&release=264.0.0&type=5 "View entitlements and limits for Regrello licenses.")