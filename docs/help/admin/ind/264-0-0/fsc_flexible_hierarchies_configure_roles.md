---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 202a2465cca79d7070615914918cc822355ec7153c3dd99419e81213c69a93d5
title: Configure Roles to Create Flexible Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_configure_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_configure_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57a2123812c1e56bc73e68ce610dc75ca79624b527818b497129bcd575b61f8b
description: A role signifies the specific functionality of a node within the hierarchy. Add the picklist values for the Role field on the Flexible Hierarchy Node object.
products:
  - Financial Services
release: "264"
---
# Configure Roles to Create Flexible Hierarchies

A role signifies the specific functionality of a node within the hierarchy. Add the picklist values for the Role field on the Flexible Hierarchy Node object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Unlimited</strong> and <strong>Agentforce</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d270641e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d270641e68 ">To add picklist values to the Role field:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d270641e68 ">
              <p>Flexible Hierarchy Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application
                permission</p>
            </td>

          </tr>
        </tbody>
      </table>

Create and configure roles according to your business requirements. For example, when building a corporate structure, you can categorize child nodes based on ownership depth, such as Wholly Owned Subsidiary, Majority-Owned Subsidiary, or Affiliate to represent the legal standing of each entity relative to the root node.

Identify the roles required when creating a flexible hierarchy for your business requirement, and [add these roles as the picklist values to the Role field of the Flexible Hierarchy Node](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US) object.