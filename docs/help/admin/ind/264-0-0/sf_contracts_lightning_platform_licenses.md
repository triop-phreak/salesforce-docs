---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8f4627ab783860a6f8034c95bc8fadbfab92bf958ccd336a5716a954f45ebf2
title: Set Up Salesforce Contracts for Lightning Platform Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_lightning_platform_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_lightning_platform_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4166ac7e05a6072eaa0f92d173409f632ce956c1bce34bb7b505e17c6cd45ad1
description: You can set up users to access Salesforce Contracts with a Lightning Platform Starter or Lightning Platform Plus license. Create a custom profile, assign the required permission sets, and grant read access to the required Contracts objects.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Set Up Salesforce Contracts for Lightning Platform Licenses

You can set up users to access Salesforce Contracts with a Lightning Platform Starter or Lightning Platform Plus license. Create a custom profile, assign the required permission sets, and grant read access to the required Contracts objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To use Salesforce Contracts, you must have a Core CRM (Sales Cloud or Sales and Service Cloud), Lightning Platform Starter, or Lightning Platform Plus license. See <a href="https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities_lightning_platform_details.htm&amp;type=5&amp;language=en_US" target="_blank">Features Available with Lightning Platform Starter, Lightning Platform Plus, and Salesforce Platform Login Licenses.</a> Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23517e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23517e81 ">To set up Salesforce Contracts with Lightning Platform Starter or Lightning Platform
              Plus license:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23517e81 ">CLM Admin User</td>

          </tr>
        </tbody>
      </table>

Prerequisite: Before you begin, make sure that Salesforce Contracts is enabled in your org. See [Enable Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_turn_on_salesforce_contracts.htm&type=5&language=en_US).

1. Create a custom profile.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Clone an existing profile that has a Salesforce Platform or Salesforce Platform Login user license.
    3. Click **Assigned Apps**, and then click **Edit**.
    4. To make the contract app visible, select **Visible** next to Salesforce Contracts.
    5. Save your changes.
2. Create a user.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Click **New User**.
    3. In the User License field, select **Salesforce Platform** or **Salesforce Platform Login**.
    4. In the Profile field, select the custom profile that you created.
    5. Save your changes.
    6. Assign the CLM Admin User or CLM Runtime User permission set to the user.
    7. If needed, add the other permission sets, such as Clause Designer User and Microsoft 365 Word Designer.
        
        See [Personas and Permission Set Licenses for Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_permission_set_licenses_for_salesforce_contracts_.htm&type=5&language=en_US).
3. Grant required object access.
    
    Assign read and edit access to these objects and set field-level security (FLS) in the user's profile.
    
    - Document Template Token
    - Document Template
    - Contract Document Version
    - Document Generation Process
    - Contract
    - Document Clause
    - Document Clause Set
    - Contract Document Version Content Document
    - Object State-related entities
    - Document Recipient
    - Document Envelope
    - Document Template Content Document
    - OmniProcess Compilation
    - OmniProcess
    - OmniProcess Element
4. Assign the relevant record types, such as Contract Lifecycle Management, to the profile.
5. Set the sharing setting for Object State Definitions and Document Recipient to Public Read Only.
6. If the user requires admin access, grant read and edit access to Clause Category Configuration.

- **[Considerations for Salesforce Contracts on Lightning Platform Licenses](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_considerations_lpp_licenses.htm&release=264.0.0&type=5)**  
    Lightning Platform Starter and Lightning Platform Plus licenses provide more limited object access than Core CRM licenses, and those restrictions carry over to Salesforce Contracts. Review these object-access limitations before you set up Salesforce Contracts for users with a Lightning Platform license.

#### See Also

- [Considerations for Salesforce Contracts on Lightning Platform Licenses](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_considerations_lpp_licenses.htm&type=5&language=en_US)