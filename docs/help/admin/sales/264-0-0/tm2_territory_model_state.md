---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 426805b28b97fd995e5d35f9bb8c9077937f56c4a360165c53e9560412260946
title: Territory Model State
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_territory_model_state.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_territory_model_state.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8c7775ac589a60af9dadfcd046e8f561cf4f97cb979a4fc3e96b5c1310dd5ea
description: Territory model state indicates whether a territory is in the planning stage, in active use, or archived. You can have only one active territory model at a time. But you can create and maintain multiple models in planning or archived state to use for extra modeling or reference. Some states reflect a territory model’s lifecycle and others indicate errors in processing when states are changed.
products:
  - Sales Cloud
release: "264"
---
# Territory Model State

Territory model state indicates whether a territory is in the planning stage, in active use, or archived. You can have only one active territory model at a time. But you can create and maintain multiple models in planning or archived state to use for extra modeling or reference. Some states reflect a territory model’s lifecycle and others indicate errors in processing when states are changed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic for some features and Lightning Experience for all features</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

The Manage Territories permission:

- Provides users access to territories in planning and archived state and to the list of accounts and leads assigned to territories in planning and archived state.
- Doesn’t provide access to the accounts and leads assigned to territories in planning and archived state. Only the name and ID fields appear in the list. To run territory planning reports, users must get access to accounts and leads via a method other than the permission.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:19.193857965451055%">
        <col style="width:80.80614203454894%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34848e83">Lifecycle State</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34848e86">Definition</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Lifecycle State" class="slds-cell-wrap" style="vertical-align:top;" headers="d34848e83 ">
            <samp>Planning</samp>
          </td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d34848e86 ">The default state for every new territory model you create. The
            <samp>Planning</samp> state lets you preview a model’s territory hierarchy
            before deploying it.
          </td>

        </tr>
        <tr class="">
          <td data-label="Lifecycle State" class="slds-cell-wrap" style="vertical-align:top;" headers="d34848e83 ">
            <samp>Active</samp>
          </td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d34848e86 ">
            <p>The state of a territory model after you activate it and all processing is complete.
              Only one model in your Salesforce organization can be active at a time. </p>
            <p style="margin-bottom:0;">A model in Active
              state lets users view model details, including hierarchies, territories, and all assigned
              accounts and users. Users assigned to territories within an active model can access and
              modify accounts and leads that they’re assigned to within that model. And territory
              forecasts are based on your active territory model.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Lifecycle State" class="slds-cell-wrap" style="vertical-align:top;" headers="d34848e83 ">
            <samp>Archived</samp>
          </td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d34848e86 ">
            <p>The state of a territory model after you archive it and all processing is complete. An
              archived model lets admins view hierarchy and rule assignments as they were configured when
              the model was active. Only the active model can be archived, and archived models can’t be
              reactivated. </p>
            <p>When you archive a territory model or delete a territory on an active model,
              the Territory field is reset to a blank value on opportunity records with those territories
              assigned.</p>
            <p style="margin-bottom:0;">And when you archive a territory model, Salesforce deletes your territory
              forecasts, forecast types, quotas, and adjustments. Before you archive a territory model,
              consider running the opportunity territory assignment filter and then taking screenshots of
              the forecasts page. You can also create a <a href="https://help.salesforce.com/articleView?id=data_defining_analytic_snap.htm&amp;language=en_US" target="_blank">snapshot</a>.</p>
          </td>

        </tr>
      </tbody>
    </table>

 
| Error State | Definition |
| --- | --- |
| Activation Failed | An error occurred during activation. Check your email for more information from Salesforce. |
| Archiving Failed | An error occurred during activation. Check your email for more information from Salesforce. |