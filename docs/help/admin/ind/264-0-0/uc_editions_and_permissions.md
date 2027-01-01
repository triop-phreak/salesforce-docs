---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be6204e174d2b7cc5df6ef2b96c1e14a6052ed2316d4e415f9fa3c2e093596dd
title: Unified Catalog Editions and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_editions_and_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_editions_and_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 978c9af4a246347e5366e64f42f1b6a24d744618ffbc1488e78bc07a12fc0bcb
description: Review the required permissions for Unified Catalog and learn how to assign them based on user roles.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Unified Catalog Editions and Permissions

Review the required permissions for Unified Catalog and learn how to assign them based on user roles.

### Required Editions

- [Availability](#uc_editions_and_permissions__availability)
- [Required Unified Catalog Editions and Permissions](#uc_editions_and_permissions__perms)
- [Customizing Permissions](#uc_editions_and_permissions__perms_customize)

## Availability

Unified Catalog is available with these products:

- Service Cloud
- Financial Services Cloud

## Required Unified Catalog Editions and Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with Unified Catalog.</td></tr></tbody></table>

To access Unified Catalog features, your org requires the Unified Catalog Add-On license and the permission set that corresponds to the user's role. The Unified Catalog add-on license is automatically included with your purchased product. The table below outlines the specific permission sets required for each persona.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4398e119"><strong>PERSONA</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4398e123"><strong>Permission Set</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4398e127"><strong>USE</strong></th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d4398e119 ">Admin</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d4398e123 ">
              <ul>
                <li>Unified Catalog Admin</li>

                <li>Context Service Admin</li>

                <li>Product Catalog Management Administrator</li>

                <li>IT Service Management Admin User</li>

              </ul>
            </td>

            <td data-label="USE" class="slds-cell-wrap" style="vertical-align:top;" headers="d4398e127 ">Provides users access to administer the Unified Catalog app and to provide
              access to designers and service reps.</td>

          </tr>
          <tr class="">
            <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d4398e119 ">Designer</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d4398e123 ">
              <ul>
                <li>Unified Catalog Agent</li>

                <li>Context Service Runtime</li>

                <li>Product Catalog Management Viewer</li>

                <li>Product Discovery User</li>

              </ul>
            </td>

            <td data-label="USE" class="slds-cell-wrap" style="vertical-align:top;" headers="d4398e127 ">Provides users access to use and manage catalog items and service
              processes.</td>

          </tr>
        </tbody>
      </table>

## Customizing Permissions

If you customize Unified Catalog, such as adding fields, create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the Unified Catalog permission set in addition to your custom permission sets. This approach ensures users always have the latest default permissions and is an alternative to cloning permission sets.