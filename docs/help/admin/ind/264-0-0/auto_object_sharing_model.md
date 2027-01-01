---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 982fd712087044509818f6f062e74490d2a18e4e78e1d4af663a062fa7daf6c0
title: Sharing Settings for Automotive Cloud Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_object_sharing_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_object_sharing_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 299a059dc13b36dec2bd012200ffbe116f82d046fb7bb5c7f6a219dbc0bb1c1b
description: Review the organization-wide default sharing settings to understand the minimum level of access for each object in Automotive Cloud. You can extend the default level of access to your users, both internal and external. You can, of course, also use permission sets, sharing rules, role hierarchies, or Experience Cloud site sharing sets to fine-tune access beyond the organization-wide default options.
products:
  - Automotive
release: "264"
---
# Sharing Settings for Automotive Cloud Objects

Review the organization-wide default sharing settings to understand the minimum level of access for each object in Automotive Cloud. You can extend the default level of access to your users, both internal and external. You can, of course, also use permission sets, sharing rules, role hierarchies, or Experience Cloud site sharing sets to fine-tune access beyond the organization-wide default options.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

For most objects, organization-wide sharing settings can be set to Private, Public Read Only, or Public Read/Write. If the organization-wide sharing setting for an object is Private or Public Read Only, an admin can grant users additional access to records by setting up a role hierarchy or defining sharing rules.

However, sharing rules can only be used to grant additional access—they can’t be used to restrict access to records beyond what was originally specified with the organization-wide sharing defaults. Admins can set different levels of access for internal, external, and guest users.

Internal Access applies to Users who work in your company and use the Automotive app. External Access applies to Users who don't work for your company and use an Experience Cloud site, such as a dealer user or a customer.

Review the recommended level of access for both internal and external users. Note that these are recommendations and you can modify the access based on your business structure and requirements

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31808e77">Object</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31808e80">Recommended Level of Minimum Access</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Account</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read/Write</li>

              <li>External: Public Read/Write</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Contact</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Controlled By Parent</li>

              <li>External: Controlled By Parent</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Product</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read/Write</li>

              <li>External: Public Read Only</li>

            </ul>
            <p style="margin-bottom:0;">Sharing settings for Vehicle Definition is controlled by the sharing settings
              for Product.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Pricebook</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Use</li>

              <li>External: Use</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Order</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Controlled By Parent</li>

              <li>External: Controlled By Parent</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Case</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read/Write/Transfer</li>

              <li>External: Private</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Lead</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read/Write/Transfer</li>

              <li>External: Public Read Only</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Opportunity</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read/Write</li>

              <li>External: Public Read/Write</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">User</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read Only</li>

              <li>External: Private</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Asset</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read/Write</li>

              <li>External: Private</li>

            </ul>
            <p style="margin-bottom:0;">Sharing settings for Vehicle are controlled by the sharing settings for
              Asset.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Account Account Relationship</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Private</li>

              <li>External: Private</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Action Plan</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read/Write</li>

              <li>External: Public Read/Write</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Action Plan Template</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read/Write</li>

              <li>External: Public Read/Write</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Assessment Indicator Definition</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read/Write</li>

              <li>External: Public Read/Write</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Branch Unit</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read/Write</li>

              <li>External: Private</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Business Brand</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Private</li>

              <li>External: Private</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Business Milestone</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Controlled By Parent</li>

              <li>External: Controlled By Parent</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Generic Visit Task</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read Only</li>

              <li>External: Public Read Only</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Generic Visit Task Context</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read Only</li>

              <li>External: Public Read Only</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Geo Country</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read Only</li>

              <li>External: Public Read Only</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Location</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read Only</li>

              <li>External: Public Read Only</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Party Role Relationship</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Private</li>

              <li>External: Private</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Person Life Event</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Controlled By Parent</li>

              <li>External: Controlled By Parent</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Product Item</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read/Write</li>

              <li>External: Public Read/Write</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Product Related Material</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read Only</li>

              <li>External: Public Read Only</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Product Request</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Private</li>

              <li>External: Private</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Product Transfer</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Private</li>

              <li>External: Private</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Program Rebate Type</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Private</li>

              <li>External: Private</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Rebate Claim</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Private</li>

              <li>External: Private</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Record Alert</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Private</li>

              <li>External: Private</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Sales Agreement</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read/Write</li>

              <li>External: Private</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Serialized Product</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read/Write</li>

              <li>External: Public Read/Write</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Visit</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read/Write</li>

              <li>External: Public Read/Write</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Warranty Term</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read/Write</li>

              <li>External: Public Read/Write</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Service Resource</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read Only</li>

              <li>External: Public Read Only</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Service Territory</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read Only</li>

              <li>External: Public Read Only</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Work Type</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read Only</li>

              <li>External: Public Read Only</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e77 ">Work Type Group</td>

          <td data-label="Recommended Level of Minimum Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d31808e80 ">
            <ul>
              <li>Internal: Public Read Only</li>

              <li>External: Public Read Only</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>