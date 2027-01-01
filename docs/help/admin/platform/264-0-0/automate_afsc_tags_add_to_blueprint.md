---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66d0d2de04f81606c1252ff78e022c535eccef935d316690f3a9a85fcf8930be
title: Add Tags to a Blueprint in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_tags_add_to_blueprint.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tags_add_to_blueprint.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c3fd775accf88ee0be15d7167e82397fcd4d5f25437d493adab2401c2f93b4f
description: Add tags to a draft blueprint to classify and organize any workflows that run from the blueprint in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Add Tags to a Blueprint in Regrello

Add tags to a draft blueprint to classify and organize any workflows that run from the blueprint in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d15477e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d15477e39 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d15477e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15477e73 ">To edit a blueprint in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15477e73 ">Admin role, Creator role, or a user with Edit access for the blueprint</td>

          </tr>
        </tbody>
      </table>

You can add tags only to draft blueprints. You can’t add or edit tags on a published blueprint. To update tags on a published blueprint, create a new version first.

You can add multiple tags to a blueprint. Tags you add to a blueprint apply to all workflows that run from it.

To add tags to a blueprint:

1. [Create a blueprint](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_blueprint.htm&release=264.0.0&type=5 "Use AI to generate a blueprint by describing your process and optionally uploading supporting documents. You can also build a blueprint from scratch or import one from another workspace. Anyone with the Creator role can generate blueprints in Regrello.") or [edit an existing blueprint](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_edit.htm&release=264.0.0&type=5 "Open an existing blueprint for editing to add stages, tasks, automations, or other changes.").
2. In the blueprint, click the **About** tab.
3. Click **Edit blueprint details**.
4. In the **Tags** field, select the tags you want to assign to the blueprint.
5. Click **Save changes**.

Regrello applies the selected tags to the blueprint and all workflows that run from it.

You can filter workflows by tags in the Home page workflow list view. Learn more about filtering by tags in [Filter Workflows by Tags in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tags_filter_workflows.htm&release=264.0.0&type=5 "Filter the workflows list view on the Home page by tag to find workflows with specific classifications in Regrello.").