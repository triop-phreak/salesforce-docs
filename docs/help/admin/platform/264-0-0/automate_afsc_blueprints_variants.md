---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cafbc3e6985b2a5209951380d21b4844014819c81959f2c2ed6b21fe755a377e
title: Customize How a Blueprint Runs Based on Criteria with Variants in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_blueprints_variants.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_variants.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 177e48bfc1779c8e6c4a009d94c937c25772a69753ba9d89009ea2e21d4a0b3f
description: Use variants to adapt a published blueprint for different teams, regions, or scenarios while preserving the original blueprint.
products:
  - Cross Cloud
release: "264"
---
# Customize How a Blueprint Runs Based on Criteria with Variants in Regrello

Use variants to adapt a published blueprint for different teams, regions, or scenarios while preserving the original blueprint.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d27279e35">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d27279e35 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## How Variants Work

With blueprint variants, you can create alternate versions of a blueprint that run different stages and tasks based on conditions you define. Use variants when you want the same process to follow different paths based on factors such as region, product type, or supplier tier.

The standard blueprint is the default blueprint used when none of the variant conditions are true. Regrello evaluates variant conditions by using first-match logic based on each variant's original publish date, with the earliest published variant evaluated first. When Regrello selects a variant and the workflow starts, Regrello doesn't reevaluate the variant conditions when workflow field values change.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note Configure variant conditions so that only one variant can match. If multiple variants have overlapping conditions, the system selects one variant, but the selection order isn't guaranteed. Overlapping conditions indicate a configuration error.

At a minimum, every variant collects the same data as the standard blueprint, but you can configure the variant to collect more data than the standard.

Each variant has its own version history and blueprint ID, separate from the standard blueprint. To update a variant, create a new version, make your updates, and publish the blueprint. To unlink a variant from the standard blueprint, remove the variant condition, and publish the variant. Learn more in [Turn on and Manage Blueprint Variants in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_variants_enable_create.htm&release=264.0.0&type=5 "Turn on variants for a blueprint to collect the same data but run different stages and tasks based on conditions you define in Regrello. Then create, update, and unlink variants as needed.")

## Variants in Linked Workflows

When a standard blueprint with variants is used in a linked workflow task and the linked workflow task restarts, variant conditions are reevaluated based on the task's state:

- If the linked workflow task hasn't started, Regrello evaluates variant conditions by using the latest field values.
- If the linked workflow task is in progress, Regrello pauses the existing workflow and resumes it. Variant conditions aren’t reevaluated.
- If the linked workflow task completes, Regrello evaluates variant conditions by using the latest field values and creates a new workflow.

## Variant Behavior If the Standard Blueprint Is Changed

Non-data changes to the standard blueprint, such as reordering tasks or changing access, don't affect variants. However, some data changes to the standard blueprint can cause a variant to become non-compliant, which prevents you from using it to create new workflows. These changes to the standard blueprint can make the variant non-compliant:

- Delete a required intake field.
- Make a previously required intake field optional.
- Add a new **Request information** field.
- Make a previously optional **Request information** field required.

- **[Turn on and Manage Blueprint Variants in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_variants_enable_create.htm&release=264.0.0&type=5)**  
    Turn on variants for a blueprint to collect the same data but run different stages and tasks based on conditions you define in Regrello. Then create, update, and unlink variants as needed.
- **[Start and Track a Workflow from a Blueprint with Variants](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_variants_start_track_workflows.htm&release=264.0.0&type=5)**  
    Start a workflow from a standard blueprint with variants. Regrello automatically selects the matching variant based on the conditions that you defined. Use columns on the Home page to filter and track workflows that Regrello created from blueprint variants.