---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4537eb76a9f1f019ffbc1fc01c35faf292e051d9f52c4b6165a44d23b7ddb051
title: Set Up External Services for Digital Lending—India
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_configure_external_services_with_named_credential.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_configure_external_services_with_named_credential.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e635427017d37806dd8502cadc6e9f9ffde0a1460572fcf413a0ce7da1a2b3b2
description: Configure external service endpoints and named credentials to integrate with external service providers.
products:
  - Financial Services
release: "264"
---
# Set Up External Services for Digital Lending—India

Configure external service endpoints and named credentials to integrate with external service providers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d270080e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d270080e69 ">To view external credentials and named credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d270080e69 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d270080e69 ">To create, edit, or delete external credentials and named credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d270080e69 ">
              <p>Manage Named Credentials </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d270080e69 ">To register an external service:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d270080e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Configure an external service and a named credential for the external service providers that you want to integrate with. For example, if you want to use different service providers to verify an applicant’s identity and AML screening, then create an external service and a named credential to authenticate with each external service provider.

1. Define an external credential.
    
    Specify an authentication protocol and permission set or profile to use when authenticating to an external service provider. An external credential represents the details of how Salesforce authenticates to an external service provider via an authentication protocol. It also links to a user’s permission set. Before you create a named credential, create one or more external credentials for it to link to. See [Define an External Credential and a Named Credential](https://help.salesforce.com/s/articleView?id=platform.external_services_define_named_credential.htm&type=5&language=en_US).
2. Define a named credential.
    
    Create a named credential to authenticate with the external service providers. A named credential specifies the URL of a callout endpoint, that is, the service you want to access, and its required authentication parameters in one definition. Named credentials connect to external credentials. See [Define an External Credential and a Named Credential](https://help.salesforce.com/s/articleView?id=platform.external_services_define_named_credential.htm&type=5&language=en_US).
    
    Make sure that you have the OpenAPI endpoint information for the service that you’re registering for. You use the endpoint information to set up a named credential. A named credential is the method External Services uses for authentication.
3. Register an external service.
    
    Register the API specification that describes your service provider’s services and methods. The API spec’s schema generates the external service operations with corresponding input and output parameters. The operations imported from your registered schema automatically creates invocable actions. You can then call these invocable actions from the prebuilt integration definitions available with Digital Lending—India. See [Register an External Service](https://help.salesforce.com/s/articleView?id=platform.external_services_schema.htm&type=5&language=en_US).
4. Give your users permissions to access the registered external service.
    1. From Setup, in the Quick Find box, enter permission sets, and then select **Permission Sets**.
    2. Select the permission set that you cloned from the Digital Lending permission set.
    3. In the Apps section, select **External Credential Principal Access**.
    4. Click **Edit**.
    5. From Available External Credential Principals, add the external services that you registered for integrating with external systems for loan-related integrations, to Enabled External Credential Principals.
    6. Save your changes.

#### See Also

- [Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&type=5&language=en_US)
- [External Services](https://help.salesforce.com/s/articleView?id=platform.external_services.htm&type=5&language=en_US)
- [Invoke External Services from OmniStudio Assets](https://help.salesforce.com/s/articleView?id=platform.external_services_omni_studio.htm&type=5&language=en_US)