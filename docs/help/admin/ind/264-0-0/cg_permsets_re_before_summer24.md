---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ff1801b9c2e356b61749844bf10689af20da628079586bd02862a5f988446b0
title: Permission Sets Before Summer ’24 (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_permsets_re_before_summer24.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_permsets_re_before_summer24.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b354a09d58c46708edb88f3f886efc5300439fc6c6eebcc288850c8104976844
description: Before Consumer Goods Summer ’24, permission sets were delivered as static resources (unmanaged permission sets) that customers had to add manually. To avail automatic managed package push upgrades, upgrade to Winter ’26 or higher. Migrate to managed permission sets and reapply your customizations to the new permission sets.
products:
  - Consumer Goods
release: "264"
---
# Permission Sets Before Summer ’24 (Enhanced Model)

Before Consumer Goods Summer ’24, permission sets were delivered as static resources (unmanaged permission sets) that customers had to add manually. To avail automatic managed package push upgrades, upgrade to Winter ’26 or higher. Migrate to managed permission sets and reapply your customizations to the new permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

If you’re using pre-Summer ’24 version of Consumer Goods, review these unmanaged permission sets for various user profiles. Unmanaged permission sets are for historical purposes only and will no longer be updated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61819e77">Permission Set</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61819e80">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61819e83">Admin</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61819e86">Supervisor</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61819e89">Sales Rep</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61819e93">Tour Driver</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61819e96">Hybrid User</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61819e99">Route Sales User</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="8" style="vertical-align:top;" headers="d61819e77 d61819e80 d61819e83 d61819e86 d61819e89 d61819e93 d61819e96 d61819e99 ">Role-Based Access</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">CGCloud Business Admin</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Business admin permission set.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">-</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">-</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">-</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">-</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">-</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">CGCloud Retail Business Admin</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Retail business admin permission set.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">-</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">-</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">-</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">-</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">-</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">CGCloud KAM</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Key Account Manager permission set.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">-</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">-</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">-</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">-</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">-</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">CGCloud Sales Support</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Sales support permission set.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">-</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">-</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">-</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">-</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">-</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">CGCloud Sales User</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Role-based access for sales users.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">-</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">X</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">-</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">-</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">-</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">CGCloud Supervisor</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Role-based access for supervisors.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">X</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">-</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">-</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">-</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">-</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">CGCloud Tour Driver</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Role-based access for tour drivers.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">-</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">&nbsp;</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">X</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">X</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">-</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">CGCloud Route Sales User</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">To perform store visits during tours on the CG offline mobile app.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">-</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">-</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">-</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">-</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">-</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">X</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">CGCloud Hybrid User</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Role-based access for hybrid users.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">-</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">-</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">-</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">X</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">-</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">CGCloud Inventory Manager</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Inventory management permission set.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">-</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">-</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">-</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">-</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">-</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">CGCloud Mobility Addon</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Mobility addon permission set.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">X</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">X</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">&nbsp;</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">X</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">X</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="8" style="vertical-align:top;" headers="d61819e77 d61819e80 d61819e83 d61819e86 d61819e89 d61819e93 d61819e96 d61819e99 ">Feature-Specific</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">Action Plans</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Enables functionality for creating and managing action plans.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">X</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">X</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">X</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">X</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">X</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">Industries Visit</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Enables functionality for managing industry-specific visits.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">X</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">X</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">X</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">X</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">X</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">Penny Perfect Pricing</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Grants access to use the Penny Perfect Pricing feature.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">X</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">X</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">X</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">X</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">X</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">Direct Store Delivery for Consumer Goods Offline Mobile App</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Use DSD and Van Sales features on desktop and mobile.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">-</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">-</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">X</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">X</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">-</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="8" style="vertical-align:top;" headers="d61819e77 d61819e80 d61819e83 d61819e86 d61819e89 d61819e93 d61819e96 d61819e99 ">
            <p>Retail Execution</p>
            <p style="margin-bottom:0;">Assign any one of the RE permission set to the user.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">Lightning Retail Execution Starter</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Grants access to use the Retail Execution features.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">X</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">X</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">X</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">X</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">X</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">Lightning Retail Execution Merchandiser</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Grants access to use the Retail Execution features.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">X</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">X</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">X</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">X</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">X</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">Lightning Retail Execution Plus</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Grants access to use the Retail Execution features.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">X</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">X</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">X</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">X</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">X</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">Lightning Retail Execution Contractor</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Grants access to use the Retail Execution features.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">X</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">X</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">X</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">X</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">X</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="8" style="vertical-align:top;" headers="d61819e77 d61819e80 d61819e83 d61819e86 d61819e89 d61819e93 d61819e96 d61819e99 ">Mobile and Sync</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">Consumer Goods Cloud Mobile Sync Admin</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Deploy apps, configure sync, and monitor mobile activities.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">-</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">-</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">-</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">-</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">-</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">Consumer Goods Cloud Mobile Sync User</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Allows a user to sync data on their mobile device.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">-</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">X</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">X</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">X</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">X</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">X</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="8" style="vertical-align:top;" headers="d61819e77 d61819e80 d61819e83 d61819e86 d61819e89 d61819e93 d61819e96 d61819e99 ">Worker and Background Processes</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">CGCloud Account Hierarchy Flattening Worker</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Worker permissions for account hierarchy flattening process.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">-</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">-</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">-</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">-</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">-</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">CGCloud Account Segmentation Worker</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Worker permissions for account segmentation process.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">-</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">-</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">-</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">-</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">-</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">CGCloud Advanced Pricing Worker</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Worker permissions for the advanced pricing engine.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">-</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">-</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">-</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">-</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">-</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e77 ">CGCloud Org Unit Hierarchy Flattening Worker</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e80 ">Worker permissions for org unit hierarchy flattening process.</td>

          <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e83 ">X</td>

          <td data-label="Supervisor" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e86 ">-</td>

          <td data-label="Sales Rep" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e89 ">-</td>

          <td data-label="Tour Driver" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e93 ">-</td>

          <td data-label="Hybrid User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e96 ">-</td>

          <td data-label="Route Sales User" class="slds-cell-wrap" style="vertical-align:top;" headers="d61819e99 ">-</td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important If you’re upgrading the Consumer Goods Cloud Managed Package, as an existing customer of the DSD and van sales capability, you can either assign the Direct Store Delivery for Consumer Goods Offline Mobile App permission set to the admin to use the DSD capability or deactivate the tour validation rules to avoid any newly introduced validation errors. See [Configure Tour Validation Rules](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_configure_tour_validations.htm&release=264.0.0&type=5 "If you upgrade the Consumer Goods Cloud Managed package and are an existing user of the DSD and van sales capability, deactivate the validation rules for truck and trailer fields on the Tour object.") for more information.