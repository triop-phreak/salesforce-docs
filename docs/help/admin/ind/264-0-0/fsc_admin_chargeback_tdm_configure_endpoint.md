---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 223812af26c970e6a181642ba54fc9729e1972b2fdaa9985a8b719888096a684
title: Configure the Endpoint for Mastercom®
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_chargeback_tdm_configure_endpoint.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_configure_endpoint.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d024087dd7a98a3780c7e837d7cb5861ea66c525f26eb98e73b64b64c7bf2de8
description: Create external credentials and named credentials with details of how Salesforce is authenticated with Mastercom.
products:
  - Financial Services
release: "264"
---
# Configure the Endpoint for Mastercom®

Create external credentials and named credentials with details of how Salesforce is authenticated with Mastercom.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d283798e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d283798e69 ">To view named credentials and external credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d283798e69 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d283798e69 ">To create, edit, or delete named credentials and external credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d283798e69 ">
              <p>Manage Named Credentials
              </p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">Customize
                Applications</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that you enabled user access to the User External Credentials object. See [Enable User Access to User External Credentials Object.](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_user_access_to_user_external_credentials_object.htm&type=5&language=en_US)

1. To specify the URL of the Mastercom endpoint, create a custom authentication external credential.
    1. From Setup, in the Quick Find box, enter Named Credentials, and then select **Named Credentials.**
    2. Go to External Credentials, and then click **New**.
    3. Enter a label and a name for the external credential.
    4. Select **Custom** as the authentication protocol.
    5. Save your changes.
    6. To create a named credential to reference the external credential that you created, go to Named Credentials, and then click **New**.
    7. Enter a label and a name for the named credential.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)
        
        Tip Copy the named credential name. Use it to update the integration definitions used for authenticating Salesforce with Mastercom for [chargebacks](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_set_up_integrations_with_mastercom.htm&type=5&language=en_US) and [second presentment](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_set_up_integrations_mastercom_second_presentment.htm&type=5&language=en_US).
    8. Enter the base URL or hostname of the callout endpoint.
        
        An example of the base URL of the Mastercard callout endpoint can be in a format https://sandbox.api.mastercard.com.
    9. Select the external credential that you created.
    10. Save your changes.
        
        The Named Credentials page opens.
2. Create a principal for the custom authentication external credential.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important After you create an external credential that uses custom authentication, create a principal for it. Principals link an external credential to permission sets or user profiles so that users can make callouts using the named credential. At run time, Salesforce ensures that the user has the permission set before accessing the external system.
    
    1. On the Named Credentials page, go to External Credentials.
    2. Select the external credential that you created.
    3. Scroll to Principals.
    4. To create a principal for the external credential, click **New**.
    5. Enter a parameter name and a sequence number.
        
        The parameter name is the name of the principal, such as Admin or Dispute Team. A sequence number specifies the order of principals to apply when a user participates in more than one principal. For example, a user could be part of multiple permission sets that are applicable for a credential provider. Priority is from lower to higher numbers.
    6. Select **Named Principal** as the identity type.
    7. Enter a username and a password.
    8. Save your changes.
3. Enable the external credential principal for users.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note To make callouts to Mastercom®, give profiles access to the principal of the external credential that you created. See [Enable External Credential Principals.](https://help.salesforce.com/s/articleView?id=xcloud.nc_enable_ext_cred_principal.htm&type=5&language=en_US)