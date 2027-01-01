---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0bed29c2c394d45b0f47c5ff2e25c25469a5c6ce226177c104e0bc7da70d7d5
title: Permissions for Community Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_permissions_for_community_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_permissions_for_community_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b31a4d813a8fb9745680b4d7dd8b60496a8a685fc1de1108cbf93ca079107a3
description: Users with the community user profiles can access the Unified Catalog app at runtime to find, manage, and reuse catalog items.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Permissions for Community Users

Users with the community user profiles can access the Unified Catalog app at runtime to find, manage, and reuse catalog items.

## Required Unified Catalog Permissions

To access Unified Catalog features, users require the Unified Catalog Community User Add On license and the permission set corresponding to their role. The table below outlines the specific permission sets required for each persona.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5660e43"><strong>PERSONA</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5660e47"><strong>Permission Set</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5660e51"><strong>USE</strong></th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d5660e43 ">Designer</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d5660e47 ">
              <ul>
                <li>Unified Catalog Agent</li>

                <li>Context Service Runtime</li>

                <li>Product Catalog Management Viewer</li>

                <li>Customer Community Plus User</li>

              </ul>
            </td>

            <td data-label="USE" class="slds-cell-wrap" style="vertical-align:top;" headers="d5660e51 ">Provides community users access to use and manage catalog items and service
              processes.</td>

          </tr>
        </tbody>
      </table>

For a Customer Community Plus User license in an Experience Cloud site, you must enable the View Content In Portals option in the user profile's General User Permission section.