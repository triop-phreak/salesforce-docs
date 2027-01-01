---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7f601dc1913dddbc74c3fadc75ecd39a547e847b3cf9c09fb685651dd16839f
title: Unified Health Scoring Data Model and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_unified_health_score_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_score_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3f20ca5642780624982f0549b78875103d33b3c751aef1ba077c67db391d38f
description: The Unified Health Scoring license gives you access to a set of objects, metadata types, and permissions that the feature requires.
products:
  - Health
release: "264"
---
# Unified Health Scoring Data Model and Permissions

The Unified Health Scoring license gives you access to a set of objects, metadata types, and permissions that the feature requires.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

## Objects

Unified Health Scoring uses these objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d197907e68">Object</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d197907e71">Purpose</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d197907e74">Required Access</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197907e68 ">Health Score</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197907e71 ">Stores the scores for a specified category for a patient.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197907e74 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197907e68 ">Health Score Action Log</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197907e71 ">Logs the actions triggered from the Dynamic Actions for Unified Health Scoring
              Lightning component.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197907e74 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197907e68 ">Action Visibility</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197907e71 ">Enables admins to connect patients to any related healthcare records in Health Cloud
              so that the visibility rules for contextual actions can be configured based on those
              records.</td>

            <td data-label="Required Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d197907e74 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>View All Records</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Metadata Types

Unified Health Scoring uses these metadata types. Score Category is the parent, and Score Range Classification and Score Category Calculated Insight are its children.

 
| Object | Purpose |
| --- | --- |
| Score Category | Defines the score category and subcategories for a unified health profile. |
| Score Range Classification | Defines how different ranges of scores are classified for a score category or subcategory. This metadata type is a subset of Health Score. |
| Score Category Calculated Insight | Defines how score categories and subcategories are mapped to their counterpart calculated insights in Data 360. This metadata type is a subset of Health Score. |