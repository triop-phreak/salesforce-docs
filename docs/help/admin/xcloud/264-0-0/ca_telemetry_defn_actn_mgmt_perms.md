---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c946ced5be63151a5dc0b3d583b36a62bfe60fbf128bbd93e18c6a35d1ed320
title: Permissions and Features for Telemetry Definition and Action Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ca_telemetry_defn_actn_mgmt_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_defn_actn_mgmt_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 655a56d1e1caffc6647c5ef6330e6a4f49262f96f6dc156b92d83dca3f45ecab
description: Review the features that you must enable and the permissions you must assign to use Telemetry Definition and Action Management.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Permissions and Features for Telemetry Definition and Action Management

Review the features that you must enable and the permissions you must assign to use Telemetry Definition and Action Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.ca_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Connected Assets features.">View edition availability</a>.</td></tr></tbody></table>

## Enable Features

Enable these features from setup to get started with Telemetry Definition and Action Management. Before you enable the features as an admin, make sure you have the System Administrator profile.

- Connected Asset Services
- Telemetry Definition and Action Management
- Prebuilt Components for Telemetry Definition and Action Management
- Context Definitions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-connected_assets-264-0-0-production-enus/cce7f858-3c95-414b-b30a-1a2b1cce011f/images/icon_note.png)

Note Note: Invoke remote actions from [Actionable Event Orchestration Setup for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_workflow.htm&type=5&language=en_US) by enabling the Context Definitions and Actionable Event Orchestration features above.

## User Permissions

Assign user permissions to user profiles based on what their roles are.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2275e107">Role</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2275e110">User Permission</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d2275e107 ">Admin or Event Designer</td>

            <td data-label="User Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d2275e110 ">
              <ul>
                <li>Context Service Admin</li>

                <li>Context Service Runtime</li>

                <li>Industry Service Excellence</li>

                <li>Omnistudio Admin</li>

                <li>Product Catalog Management Designer</li>

                <li>Telemetry Definition and Action Management Designer</li>

                <li>Unified Catalog Admin</li>

                <li>Asset Connected Services</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d2275e107 ">Runtime User</td>

            <td data-label="User Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d2275e110 ">
              <ul>
                <li>Context Service Runtime</li>

                <li>Industry Service Excellence</li>

                <li>Asset Connected Services</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>