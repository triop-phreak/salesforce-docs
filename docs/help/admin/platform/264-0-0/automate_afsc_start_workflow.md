---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae7062e93c3616c9b6ae29a1838ad461225c9eed51311f0eb02f09645c5a6e29
title: Creating and Starting a Workflow in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_start_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_start_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f70d603f1a2f19fe76fc8fdc013779062a2c0e9e74db67867d8392d7cfc0e44b
description: Create a workflow from a blueprint, bulk-start many workflows from a CSV file, or start a workflow by sending an email to begin automating your business process.
products:
  - Cross Cloud
release: "264"
---
# Creating and Starting a Workflow in Regrello

Create a workflow from a blueprint, bulk-start many workflows from a CSV file, or start a workflow by sending an email to begin automating your business process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d38292e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d38292e37 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## How Starting a Workflow Works

Start a workflow from a published or draft blueprint, or create one from scratch without a blueprint at all. When you start a workflow from a blueprint that has intake fields, those fields appear on a page for you to fill in before the workflow begins.

After you create a workflow, it starts running immediately. Regrello activates the first stage and its tasks, and assignees receive email notifications with information needed to complete their tasks. The workflow progresses through its stages automatically as tasks complete.

## Ways to Start a Workflow

Regrello provides several ways to start workflows depending on how many you need to create and where the trigger originates.

Start a single workflow manually from a published or draft blueprint. Select the blueprint, fill in any required intake fields, and the workflow begins. To learn more, see [Create and Start a Workflow from a Blueprint in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_workflow_from_blueprint.htm&release=264.0.0&type=5 "Create a workflow from a blueprint to begin automating your business process. You can start a workflow from anywhere in Regrello, including from a blueprint list, or from inside an open blueprint.").

Build a one-time workflow directly without a blueprint. Use this approach for ad-hoc processes that you don't plan to repeat or reuse. To learn more, see [Create a Workflow from Scratch in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_workflows_create_from_scratch.htm&release=264.0.0&type=5 "Build a one-time workflow directly without using a blueprint in Regrello.").

Upload a CSV file to start up to 2,498 workflows at once. Each row in the file creates a separate workflow with its own field values. Use bulk start for high-volume, repetitive processes like onboarding batches of suppliers or sending quarterly reviews. To learn more, see [Start Multiple Workflows from a CSV File in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bulk_start_workflows_csv.htm&release=264.0.0&type=5 "Upload a CSV file to start up to 2,498 workflows at the same time in Regrello.").

Configure a blueprint so stakeholders can start workflows by sending an email, without signing in to Regrello. Use email-triggered workflows for intake processes where requesters aren't workspace users. To learn more, see [Turn On Starting a Workflow from an Email](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_start_workflow_via_email.htm&release=264.0.0&type=5 "Configure the blueprint so stakeholders can start workflows by sending an email without signing in to Regrello.").

To learn more, explore these links.

- **[Create and Start a Workflow from a Blueprint in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_workflow_from_blueprint.htm&release=264.0.0&type=5)**  
    Create a workflow from a blueprint to begin automating your business process. You can start a workflow from anywhere in Regrello, including from a blueprint list, or from inside an open blueprint.
- **[Create a Workflow from Scratch in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_workflows_create_from_scratch.htm&release=264.0.0&type=5)**  
    Build a one-time workflow directly without using a blueprint in Regrello.
- **[Start Multiple Workflows from a CSV File in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bulk_start_workflows_csv.htm&release=264.0.0&type=5)**  
    Upload a CSV file to start up to 2,498 workflows at the same time in Regrello.
- **[Turn On Starting a Workflow from an Email](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_start_workflow_via_email.htm&release=264.0.0&type=5)**  
    Configure the blueprint so stakeholders can start workflows by sending an email without signing in to Regrello.

#### See Also

- [Tracking Workflows in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tracking_workflows.htm&release=264.0.0&type=5 "Track workflow status, task progress, due dates, and ownership so you can keep work on schedule in Regrello.")
- [Manage Home Workflow List Views in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_workflows_list_views.htm&release=264.0.0&type=5 "Create, edit, sort, share, and set a default list view to organize workflows in Regrello.")
- [Designing Automation Templates in Blueprints in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints.htm&release=264.0.0&type=5 "Learn how blueprints work as reusable templates for automated workflows in Regrello.")