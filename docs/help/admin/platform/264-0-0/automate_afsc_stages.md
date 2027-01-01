---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e43979939ee6b2c6be2c02af10f578849f8727eff56daf591d8c7f5841682165
title: Stages in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_stages.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_stages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da63d1f3264e63075d1f6ab6eee2843d671afe380ee588352b1d9d2f271694e9
description: Stages organize the tasks in a blueprint into logical phases. Use stages to break a process into manageable milestones and control when each part of the workflow runs.
products:
  - Cross Cloud
release: "264"
---
# Stages in Regrello

Stages organize the tasks in a blueprint into logical phases. Use stages to break a process into manageable milestones and control when each part of the workflow runs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d10043e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d10043e39 ">
              <p>This feature is a workspace that’s external to your Salesforce org and requires
                a Regrello license. </p>
              <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
                executive.</p>
            </td>

          </tr>
        </tbody>
      </table>

## How Stages Organize Work

Each stage groups related tasks together. For example, a supplier onboarding blueprint can have stages for Document Collection, Review, and Approval. By default, Regrello uses a linear execution model: Stage 1 must complete before Stage 2 can begin. Within a stage, tasks often run simultaneously, but the next stage doesn't start until all required tasks in the current stage finish. Learn how to create a stage in [Create a Stage in Agentforce Operations](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_stage.htm&release=264.0.0&type=5 "Create a stage in a blueprint to organize tasks into logical phases of your process in Regrello.").

## Controlling Stage Flow with Conditional Branching

You can also define conditional branching that controls whether a stage runs based on field values from earlier tasks. Use conditional branching to route the workflow down different paths for different inputs. Learn more in [Split a Blueprint's Path in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_split_path.htm&release=264.0.0&type=5 "Route workflows down different paths based on field values from earlier stages. Use conditional branching when different inputs lead to different stages, approvals, or outcomes.").

To learn more, explore these links.

- **[Create a Stage in a Blueprint](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_stage.htm&release=264.0.0&type=5)**  
    Create a stage in a blueprint to organize tasks into logical phases of your process in Regrello.
- **[Stage Start Conditions in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_stage_start_conditions.htm&release=264.0.0&type=5)**  
    Review the start condition options available when you create or edit a stage in a blueprint in Regrello.