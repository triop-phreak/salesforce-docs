---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75d237bbe282a61cd824bb4fbca25236124a82f8bcaac3088fce1a11c531c191
title: Assign Permissions to System Admins for Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_roles_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_roles_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b177526a22979ad4f912104feae63e9e7d01c223e06d21cdf5431d032880b56
description: Assign admins the permissions that they require to work with Context Services, context definition, and set up pricing for ad products and services..
products:
  - Media
release: "264"
---
# Assign Permissions to System Admins for Advertising Sales Management

Assign admins the permissions that they require to work with Context Services, context definition, and set up pricing for ad products and services..

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71759e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e65 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e65 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Admins who are assigned the System Administrator profile or a clone of the System Administrator profile by default have access to set up and manage a Salesforce instance. Here are the list of permission sets that admins needs in addition:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71759e115">Permission Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71759e118">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71759e121">Use</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71759e124">Business Requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Type" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d71759e115 ">Permission set</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e118 ">Context Service Admin</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e121 ">Provides users access to create and manage context definitions.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e124 ">Admins can extend the standard Media Plan Transaction Context.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e118 ">Salesforce Pricing Admin</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e121 ">Provides users access to the Salesforce Pricing Setup page.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d71759e124 ">Admins must extend the default pricing procedures for their company's ad
              product and service offerings, and set up Salesforce Pricing and Product Discovery.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e118 ">Salesforce Pricing Design Time User</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e121 ">Provides users access to configure pricing procedures.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e118 ">Product Discovery Admin</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e121 ">Provides users access to the Product Discovery Settings page in Setup.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e118 ">Product Configurator</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e121 ">Provides users access to turn on Product Configurator.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e124 ">Admins must turn on settings that enable ad sales admins to configure product
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e118 ">DRO Admin User</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e121 ">Provides users access to administer Dynamic Revenue Orchestrator.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e124 ">Admins must set up Dynamic Revenue Orchestrator to enable system integrators to create
              processes that send ad sales data to external systems such as ad servers.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e118 ">Omnistudio Admin</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e121 ">Provides users access to work with Omnistudio capabilities such as Data
              Mapper.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d71759e124 ">Admins can configure document templates that media planners sales reps
              use to create proposal pitch decks and contracts.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e118 ">
              <p>DocGen Designer</p>
              <p>AND</p>
              <p>CLM Admin User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio
                User</p>
            </td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e121 ">Provides users access to create document templates.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e118 ">Rule Engine Designer</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e121 ">Provides users access to create and manage components of Business Rules Engine such as
              decision tables.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e124 ">Admins can configure decision tables that decide the information that's displayed on
              media plans and the ad placements added to media plans.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d71759e115 ">System permission</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e118 ">Manage Flows</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e121 ">Provides users access to create flows.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e124 ">Admins can create a new version of the Set Ad Quote Line Goals flow and activate
              it.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e118 ">Manage Revenue Cloud</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e121 ">Provides users access to create sales transaction types.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d71759e124 ">Admins can create sales transaction types for media plans and media proposals.</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Open the user record of the admin.
3. Click **Permission Set Assignments** | **Edit Assignments**.
4. Move these permission sets to the Enabled Permission Sets list:
    - Context Service Admin
    - Salesforce Pricing Admin
    - Salesforce Pricing Design Time User
    - Product Discovery Admin
    - Product Configurator
    - DRO Admin User
    - Omnistudio Admin
    - DocGen Designer
    - CLM Admin User
    - OmniStudio User
    - Rule Engine Designer
5. Save your changes.
6. Assign the Manage Flows and the Manage Revenue Cloud system permissions to system admins using a custom permission set.
    
    See [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US).

#### See Also

- [_Salesforce Help_: Assign Revenue Cloud Permission Sets to System Admin User](https://help.salesforce.com/s/articleView?id=ind.admin_permission_sets.htm&language=en_US)