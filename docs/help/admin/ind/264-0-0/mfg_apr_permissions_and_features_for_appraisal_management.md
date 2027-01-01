---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 910f1945c874eff55a303f9b8a19cb990b4e11e20b291be76ca82d5708fed43e
title: Permissions and Features for Appraisal Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_apr_permissions_and_features_for_appraisal_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_apr_permissions_and_features_for_appraisal_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03c900bafedf5442f1a864c89d6279058bac65014c1860340017c49b6e26a340
description: Review the required licenses and permissions to use Appraisal Management in Manufacturing Cloud.
products:
  - Manufacturing
release: "264"
---
# Permissions and Features for Appraisal Management

Review the required licenses and permissions to use Appraisal Management in Manufacturing Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Enable Features

Enable these features to get started with Appraisal Management for Manufacturing. To enable the features for Manufacturing Cloud, first assign yourself the System Administrator user profile. Then, assign the required permission set licenses and permission sets to your User record.

 
| Feature | Description |
| --- | --- |
| Setup> Feature Settings> Appraisal Management Settings> Appraisal Management | Turn on Appraisal Management to access the data model and the various records for appraisal management. |
| Setup> Feature Settings> Service Console for Manufacturing | Turn on Service Console for Manufacturing. |
| Setup> Feature Settings> Manufacturing | Turn on the required Manufacturing Cloud features where you need to use appraisal management, such as Sales Agreement or Advanced Account Forecasting. |

## Permission Sets and User Permissions

Assign permission sets to user profiles.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31489e134">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31489e134 ">To configure appraisal management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31489e134 ">
              <ul>
                <li>Assign the <strong>Manufacturing Foundation User</strong> permission set to your users. </li>

                <li>Ensure the user profile or a permission set includes the <strong>Manage Appraisals
                    and Valuations</strong> user permission.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Licensing Requirements

- **Manufacturing Foundation**: Required for access to the Appraisal data model entities and fields.
- **Manufacturing for Service Console**: Requires the Industries Service Excellence permission set license and an associated permission set. Provides access to service-specific capabilities, including the Service Console for Manufacturing.