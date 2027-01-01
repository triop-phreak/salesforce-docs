---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2789fb4be120d45cee021e122ee49addfd9835262408747289db593ea67dc340
title: Configure Secure Access to Visa Resolve Online
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_tdm_cnfgr_secure_access_to_vrol.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_cnfgr_secure_access_to_vrol.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46162faa6ce4113b7725cdbb7959c093d6f3cca92cb4d3b1b6483f8fd54b5d95
description: Exchange settlement and transaction data securely between Salesforce and Visa Resolve Online (VROL). This configuration establishes the authenticated handshake required to authorize every settlement request and transaction inquiry so that your connection with the payment network remains uninterrupted.
products:
  - Financial Services
release: "264"
---
# Configure Secure Access to Visa Resolve Online

Exchange settlement and transaction data securely between Salesforce and Visa Resolve Online (VROL). This configuration establishes the authenticated handshake required to authorize every settlement request and transaction inquiry so that your connection with the payment network remains uninterrupted.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d28617e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28617e71 ">To view named credentials and external credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28617e71 ">View Setup and Configuration </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28617e71 ">To create, edit, or delete named credentials and external credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28617e71 ">
              <p>Manage Named Credentials</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that you’ve enabled user access to the User External Credentials object. See [Enable User Access to User External Credentials Object for Transaction Dispute Management](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_user_access_to_user_external_credentials_object.htm&release=264.0.0&type=5 "To authenticate users with external systems, such as Mastercom®, enable access to the User External Credentials object. Users need this access to store the encrypted tokens required to perform callouts, such as retrieving transaction data or submitting chargebacks.").

1. Define the authentication protocol needed for the connection by creating an external credential.
    1. From Setup, in the Quick Find box, enter Named Credentials, and then select **Named Credentials**.
    2. Go to External Credentials, and then click **New**.
    3. Enter a label and a name for the external credential.
    4. Select **Basic Authentication** as the authentication protocol.
    5. Save your changes.
2. Add your specific identity credentials to the external credential by creating a principal.
    1. In the Principals section of the VisaRTSI external credential, click **New**.
    2. Enter Authorization1 as the parameter name.
    3. Select **Named Principal** as the identity type.
    4. Enter 1 as the sequence number.
    5. Enter your username and password.
    6. Save your changes.
3. To configure the connection with VROL for settlement-related services, create a named credential.
    1. From Setup, in the Quick Find box, enter Named Credentials, and then select **Named Credentials**.
    2. Click **New**.
    3. Enter FSC\_VisaSI as the label and name for the named credential.
    4. Select the external credential that you created.
    5. Select **Server** as the client certificate.
    6. Enter https://mte-vrolgateway.visa.com/rsrv\_rolsi-mte2/api as the URL.
    7. Save your changes.
4. To configure the connection with VROL for transaction-related services, create a named credential.
    1. From Setup, in the Quick Find box, enter Named Credentials, and then select **Named Credentials**.
    2. Click **New**.
    3. Enter FSC\_VisaTI as the label and name for the named credential.
    4. Select the external credential that you created.
    5. Select **Server** as the client certificate.
    6. Enter https://mte-vrolgateway.visa.com/rsrv\_rolti-mte2/api as the URL.
    7. Save your changes.
5. Grant access to the external credential principal on the system administrator profile and on any permission sets assigned to users who need this access. See [Enable external credential principal access](https://help.salesforce.com/s/articleView?id=xcloud.nc_enable_ext_cred_principal.htm&type=5&language=en_US).