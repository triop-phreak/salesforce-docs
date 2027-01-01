---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db26c476d9437b5e583b2a619629eccd619d0da2418bd459aad68c3c269b1e2f
title: Start and Track a Workflow from a Blueprint with Variants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_blueprints_variants_start_track_workflows.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_variants_start_track_workflows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c7d23d652aa7d623c34e4469854591aba0113960ba1a00babf10640f1507366
description: Start a workflow from a standard blueprint with variants. Regrello automatically selects the matching variant based on the conditions that you defined. Use columns on the Home page to filter and track workflows that Regrello created from blueprint variants.
products:
  - Cross Cloud
release: "264"
---
# Start and Track a Workflow from a Blueprint with Variants

Start a workflow from a standard blueprint with variants. Regrello automatically selects the matching variant based on the conditions that you defined. Use columns on the Home page to filter and track workflows that Regrello created from blueprint variants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d17839e32">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d17839e32 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Starting a Workflow

You can only start workflows from the standard blueprint, not directly from a variant. When you start a workflow, Regrello evaluates the variant conditions in the order you published them, and automatically selects the first matching variant. If no variant conditions are met, Regrello uses the standard blueprint.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note Regrello evaluates variant conditions once at workflow creation. The system doesn't re-evaluate conditions if workflow field values change later.

To confirm which blueprint Regrello used, open the **About** tab of the workflow.

## Find and Track Variant Workflows

On the Home page, use the Blueprint ID column to filter workflows created from any set of blueprints. If the selected blueprint is a standard blueprint that has variants, to view all variants, select **Include variants**.