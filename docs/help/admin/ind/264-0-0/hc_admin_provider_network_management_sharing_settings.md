---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 361782cd3823124e125ef544f4c1e6bd7dc75fe50f4af6454c63ae59a8b0f9be
title: Enable Sharing Settings for Your Provider Experience Cloud Site Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_sharing_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_sharing_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d24c965f10a38e7bfef16de0141520f0a5a59289cfbdd82f3f00730946c6c2a4
description: Enable sharing settings for objects so that your site users (new or recruited providers) can access records that recruitment specialists create during the recruitment process. Specify the rule criteria for sharing records and select the users with whom the data must be shared.
products:
  - Health
release: "264"
---
# Enable Sharing Settings for Your Provider Experience Cloud Site Users

Enable sharing settings for objects so that your site users (new or recruited providers) can access records that recruitment specialists create during the recruitment process. Specify the rule criteria for sharing records and select the users with whom the data must be shared.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d133668e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133668e66 ">To create sharing rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133668e66 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Sharing Settings.
2. Create a sharing rule for the Accounts object.
    1. Click **New**.
    2. Enter a label and rule name.
    3. Select the **Guest user access, based on criteria** rule type.
    4. Specify the criteria for sharing records, as required.
    5. Share with the Guest User profile for your provider site.
    6. Set **Read Only** as the default level of access.
    7. Save your changes.
3. Create a sharing rule for these objects.
    
    - Board Certifications
    - Business Licenses
    - Care Provider Adverse Actions
    - Care Specialties
    - Healthcare Providers
    - Healthcare Provider NPIs
    - Healthcare Provider Specialties
    - Individual Applications
    - Insurance Policies
    - Omni DataPacks
    - Omni Data Transformations
    - Omni Electronic Signature Templates
    - Omni Processes
    - Omni UI Cards
    - OmniScript Saved Sessions
    - Person Educations
    - Person Employments
    - Data Mapper Bulk Data
    - Vlocity DocuSign Template
    
    1. Click **New**.
    2. Enter a label and rule name.
    3. Select the **Based on record owner** rule type.
    4. Specify the criteria for sharing records. Select **Roles** and then select the role name to share the records owned by users of that role.
    5. Share with **Public Groups** and then select the group name to share the records with users of that group.
    6. Set **Read/Write** as the default level of access.
    7. Save your changes.

#### See Also

- [_Salesforce Help_: Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_about_sharing_rules.htm&type=5&language=en_US)