---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a118cf55a89dc3a8d71217e7d30f3b116af6ec3b178280628e64e6769860abd
title: Set up a Tour Driver Profile in Retail Execution (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_setup_tour_driver.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_setup_tour_driver.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d10835167f9d251791c8bbff6e701db6624171077c33338bfec751da78d81726
description: Consumer Goods Cloud Enhanced Model doesn't provide a separate user profile for tour drivers. Create a user profile or clone an existing Sales Rep user profile and assign the tour driver permission sets in case you haven’t done so during the installation.
products:
  - Consumer Goods
release: "264"
---
# Set up a Tour Driver Profile in Retail Execution (Enhanced Model)

Consumer Goods Cloud Enhanced Model doesn't provide a separate user profile for tour drivers. Create a user profile or clone an existing Sales Rep user profile and assign the tour driver permission sets in case you haven’t done so during the installation.

### Required Editions

Make sure that multiple customers are added to a route.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49337e49">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49337e49 ">To set up a tour driver profile:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49337e49 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>
          </tr>
        </tbody>
      </table>

1. To access the offline application, assign these permission sets to the tour driver:
    - Direct Store Delivery for Consumer Goods Offline Mobile App
    - CGCloud Tour Driver OR (CGCloud Retail Tour Driver AND CGCloud Retail User)
    - Consumer Goods Cloud Mobile Sync User
2. Assign the DSD sync configuration to a new or existing user profile with a driver persona.
3. Assign the user profile to the tour driver with the CGCloud Tour Driver Or (CGCloud Retail Tour Driver and CGCloud Retail User) user permission set.
    
    You can assign the DSD sync configuration to a role or directly to a user.

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [Add or Remove Required Custom Permissions](https://help.salesforce.com/s/articleView?language=en_US&id=sf.custom_perms_required_perms.htm&type=5)