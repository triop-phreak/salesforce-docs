---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2cfa805e02cfa4999b8a89859e6b34966b92c7d65058e252e2d39fb328a3a81
title: Turn On Starting a Workflow from an Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_start_workflow_via_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_start_workflow_via_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd49cccac911f99f5d167a83f0346cc9e50d6377c198922424e69c9df9a72b29
description: Configure the blueprint so stakeholders can start workflows by sending an email without signing in to Regrello.
products:
  - Cross Cloud
release: "264"
---
# Turn On Starting a Workflow from an Email

Configure the blueprint so stakeholders can start workflows by sending an email without signing in to Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d20833e36">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d20833e36 ">
              <p>This feature is a workspace that’s external to your Salesforce org and requires
                a Regrello license. </p>
              <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
                executive.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d20833e70">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20833e70 ">To create workflows in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20833e70 ">Admin role, Creator role, or Workflow owner access</td>

          </tr>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20833e70 ">To manage workflows in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20833e70 ">Admin role, Workflow owner access, or Edit access</td>

          </tr>
        </tbody>
      </table>

To support high-velocity intake, such as receiving purchase orders or freight invoices, stakeholders can start workflows by sending an email. Each blueprint gets a unique, customizable system email address. When you send an email to that address, Regrello creates a workflow instantly.

With this feature, stakeholders can interact with the platform without signing in.

1. [Create a blueprint](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_blueprint.htm&release=264.0.0&type=5 "Use AI to generate a blueprint by describing your process and optionally uploading supporting documents. You can also build a blueprint from scratch or import one from another workspace. Anyone with the Creator role can generate blueprints in Regrello.") or [edit an existing blueprint](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_edit.htm&release=264.0.0&type=5 "Open an existing blueprint for editing to add stages, tasks, automations, or other changes.").
2. In the blueprint, click the **Settings** tab.
3. For **Create workflows via email,** click **Set up**.
4. Select **Allow users to create workflows via email once this blueprint has been published.**
5. Confirm that the **Workflow owner** field has a value. If not, assign an owner.
6. Customize the system email address for the blueprint.
7. Optionally, to send a confirmation email to the person who sent the email, select **Send a confirmation email after a workflow is created via email.**
8. Click **Next**.
9. Configure who can create workflows via email:
    - Restrict to individuals with the Start workflows access.
    - Limit access to specific domains. Then, add the domains to give access to
    - Open access to anyone who has the email address.
10. Click **Save**.
11. Publish the blueprint.

When someone sends an email to the blueprint's system email address, Regrello creates and starts a workflow from the blueprint.