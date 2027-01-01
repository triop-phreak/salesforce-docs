---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13c2414a3ddff04b44951256da66e296f12eb1f7d0ecc4696236d8fd32a4f47a
title: Object Permissions for B2C Referrals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_setup_object_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_setup_object_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5cee9a77aa1f802f89d7188c8d4d71159495dfabdaae949f3d0236c0dc58a2b9
description: B2C Referrals comes with a set of objects to view and manage referral programs. Admins must provide role-specific object access to users in the org. For example, marketing managers need permission to view, create, and edit referral programs and their related records whereas admins need access to delete records as well.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Object Permissions for B2C Referrals

B2C Referrals comes with a set of objects to view and manage referral programs. Admins must provide role-specific object access to users in the org. For example, marketing managers need permission to view, create, and edit referral programs and their related records whereas admins need access to delete records as well.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

Admins can provide users access to objects by using either a:

- Custom permission set
- Custom profile

## Role-Specific Object Access

Here are the objects that you must provide users access to:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16579e92">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16579e95">Admins</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16579e98">Marketing Manager</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Contact</td>

            <td data-label="Admins" class="slds-cell-wrap" rowspan="28" style="vertical-align:top;" headers="d16579e95 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

                <li>Delete</li>

                <li>View All Records</li>

                <li>Modify All Records</li>

              </ul>
            </td>

            <td data-label="Marketing Manager" class="slds-cell-wrap" rowspan="28" style="vertical-align:top;" headers="d16579e98 ">
              <ul>
                <li>Read</li>

                <li>Create</li>

                <li>Edit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Communication Channel Template</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Communication Channel Type</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Extended Reward</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Extended Reward Definition</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Internal Organization Unit</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Internal Organization Unit Communication Channel</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Journal SubType</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Journal Type</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Loyalty Program</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Loyalty Program Engagement Attribute</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Loyalty Program Member</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Loyalty Program Member Attribute Value</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Loyalty Program Member Promotion</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Loyalty Program Process</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Loyalty Program Process Rule</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Loyalty Program Widget</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Promotion</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Promotion Market Segment</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Promotion Stage</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Promotion Stage Communication Channel Template</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Promotion Stage Email Template</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Promotion Stage Template</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Promotion Template</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Promotion Template Extended Reward Definition</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Referral</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Voucher</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d16579e92 ">Voucher Definition</td>

          </tr>
        </tbody>
      </table>

The Promotion Market Segment is available only in orgs where Data 360 is enabled.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip The standard System Administrator profile comes with read, create, edit, delete, view all records, and modify all records access for all Referral Marketing objects. If you assign the System Administrator profile to admins, you don’t need to provide them with access to the Referral Marketing objects. If you assign a custom profile to admins, ensure that admins have the required Referral Marketing object access.

#### See Also

- [_Salesforce Help_: Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US)
- [_Salesforce Help_: Create or Clone Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_cloning.htm&language=en_US)