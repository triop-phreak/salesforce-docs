---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e4efb7f25466355a6d47b3c5d4c678c2e9e3f48770e014388729eb08b7b1625
title: Set Object Permissions for the Medicare Sales Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_dhi_set_object_permissions_medicare_sales.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_set_object_permissions_medicare_sales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8422276d6a7163d225cdf4ef8988c548c0710db248ef788f53e5531f818df3dc
description: Give the Medicare Sales Partner User profile and the internal user profile access to the objects used to enroll a beneficiary.
products:
  - Health
release: "264"
---
# Set Object Permissions for the Medicare Sales Profile

Give the Medicare Sales Partner User profile and the internal user profile access to the objects used to enroll a beneficiary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d220474e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d220474e64 ">To edit object permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220474e64 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

Use the Medicare Sales Partner User profile that you created in [Create Partner User Profiles](https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_health_insurance_create_a_partner_profile.htm&release=264.0.0&type=5 "Create the DHI Partner User and Medicare Sales Partner User profiles, and grant the system permissions that those partner users need."). This profile gets the same object access as DHI Partner User, except Group Class, Group Class Summary, and Group Census Group Class Summaries.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220474e105">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220474e108">Access</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d220474e105 ">
              <p>Quote</p>
              <p>Quote Line Item Related Object</p>
              <p>Group Census</p>
              <p>Group Census Member</p>
              <p>Opportunities</p>
              <p>Contract Group Plan</p>
              <p style="margin-bottom:0;">Application Usage Assignment</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d220474e108 ">Create, Read, Edit, Delete</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d220474e105 ">
              <p>Product</p>
              <p>Catalog</p>
              <p>Categories</p>
              <p>Price Books</p>
              <p>Product Component Groups</p>
              <p>Product Attribute Definitions</p>
              <p>Attribute Categories</p>
              <p>Attribute Category Attributes</p>
              <p>Care Provider Searchable Field</p>
              <p>Business Milestone</p>
              <p>Authorization Form</p>
              <p>Authorization Form Text</p>
              <p style="margin-bottom:0;">Product Surcharges</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d220474e108 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d220474e105 ">Authorization Form Consent</td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d220474e108 ">Read, Create</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d220474e105 ">
              <p>Insurance Policies</p>
              <p style="margin-bottom:0;">Insurance Policy Transaction</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d220474e108 ">Read, Create, Edit</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Select **Medicare Sales Partner User**, and then click **Edit**.
3. In Standard Object Permissions, set the access for each object in the table.
4. Save your changes.
5. Open the internal user profile, click **Edit**, and set the same object access.
6. Save your changes.