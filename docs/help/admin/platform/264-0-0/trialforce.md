---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4ba2f0029c48ef5f3f161339dd6391ba41c02724cf7e137d5953940820ec422
title: Create a Trialforce Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/trialforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.trialforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2085201e844b3872f473f0c0695c451f0d7d0a21d259ab1c014bbed1e899dea
description: Create a template to simplify signing up trial organizations.
products:
  - Salesforce Platform
release: "264"
---
# Create a Trialforce Template

Create a template to simplify signing up trial organizations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1259e64">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1259e64 ">To manage Trialforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1259e64 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The default trial length is 10 days for trial orgs created from a Trialforce template. To change the trial length associated with this template, contact Salesforce Customer Support.

1. Click **New Trialforce Template**.
    
    Templates must be less than or equal to 1 GB. Otherwise, template creation fails.
    
    You can create up to 10 Trialforce templates per TSO. If this button is unavailable, delete the excess templates before creating new ones. Partners that require additional templates can contact Salesforce Partner Support.
2. Specify a description of the template and whether to include data in the dialog that appears.
3. Click **Save**.

You‘re sent an email with the ID of the new template after it’s generated. Submit the template for review before you can use it to sign up trial organizations. Remember to generate a new template each time you make updates to your TSO so that your trials always reflect the most recent state.

Each template has a status with one of these values.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:27.027027027027025%"> <col style="width:72.97297297297297%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">In Progress</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">When a template is first created, it always has this status. It then moves to either Success or Error status.</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Success</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">The template can be used to create trial organizations.</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Error</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">The template cannot be used because something has gone wrong and debugging is required.</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Deleted</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">The template is no longer available for use. Deleted templates are removed during system updates.</td></tr></tbody></table>