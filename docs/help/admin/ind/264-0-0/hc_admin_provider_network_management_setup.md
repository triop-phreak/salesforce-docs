---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54f7e2ec5e24dd2535e80f565f3df82e0fa860f3a2ebfaddeca93ee5d0542ea4
title: Get Started with Provider Network Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c05fcc27388efe99156336f9104c425c0681691f3ff7ca85a00377330dca2f0a
description: Help payers and provider groups to efficiently manage provider applications and enrollment, construct effective provider networks, and retain top healthcare talent using Health Cloud's Omnistudio-based workflows. Set up Provider Network Management to give your users a one-stop solution for provider registration, nomination, recruitment, credentialing, and verification.
products:
  - Health
release: "264"
---
# Get Started with Provider Network Management

Help payers and provider groups to efficiently manage provider applications and enrollment, construct effective provider networks, and retain top healthcare talent using Health Cloud's Omnistudio-based workflows. Set up Provider Network Management to give your users a one-stop solution for provider registration, nomination, recruitment, credentialing, and verification.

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
      </table>

- **[Assign Licenses and Permissions for Provider Network Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_licenses_permissions.htm&release=264.0.0&type=5)**  
    To use Provider Network Management, set up the required licenses and permissions.
- **[Verify Prerequisites for Setting up Provider Network Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_prerequisites.htm&release=264.0.0&type=5)**  
    To use Provider Network Management, complete these prerequisites.
- **[Configure Omnistudio Settings for Provider Network Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_omnistudio_runtime.htm&release=264.0.0&type=5)**  
    To seamlessly run Provider Network Management Omniscripts in Health Cloud, verify the Managed Package Runtime setting is disabled.
- **[Create User Roles for Admin and Standard Users](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_create_user_role.htm&release=264.0.0&type=5)**  
    Create user roles for admin and standard users, and then associate users to their respective roles. Users associated with the roles can complete the recruitment process effectively.
- **[Create the Carrier Record Type for Account](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_account_record_type.htm&release=264.0.0&type=5)**  
    Help your credentialing specialists handle the provider credentialing and verification processes by setting up the Carrier record type for the Account object and assigning it to the relevant user profiles. Then create the required account records. Providers select these carrier (insurance company) records when they fill in their Professional Liability Coverage information during the credentialing process.
- **[Create the Provider Record Type for Lead](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_lead_record_type.htm&release=264.0.0&type=5)**  
    Help your credentialing specialists handle the provider credentialing and verification processes by setting up the Provider record type for the Lead object and creating the required lead records. A leads record type must be associated with a leads process. If you don't have any active lead processes, you need to create one before you create the Provider record type.
- **[Create the Provider Record Type for Contract](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_provider_record_type.htm&release=264.0.0&type=5)**  
    At the end of the provider verification process, Salesforce creates contracts of Provider record type. It’s important that you set up the Provider record type for the Contract object to help your credentialing specialists complete the provider verification process seamlessly.
- **[Configure Remote Site Settings for the NPPES Registry Site](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_allowlist_nppes_api.htm&release=264.0.0&type=5)**  
    Before any apex callout, visualforce page, or javascript code using XmlHttpRequest can access the NPPES API, the API must be registered in the Remote Site Settings page, or the callout fails. Salesforce prevents calls to unauthorized network addresses.
- **[Set up an Integration Definition to Connect Your Org with the NPPES Registry](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_set_up_integration_definition_for_apex_class.htm&release=264.0.0&type=5)**  
    Use an integration definition to connect your org with the NPPES Registry. APIs work with the integration definitions to perform operations in both Salesforce and the NPPES Registry.

#### See Also

- [_Salesforce Help_: Enroll Providers in a Network](https://help.salesforce.com/s/articleView?id=sf.hc_provider_network_management_enrollment.htm&language=en_US)