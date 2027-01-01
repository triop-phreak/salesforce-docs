---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d274dff3d895bcef4210d2f659c4b45d942e0755ff2aa171e6c466cd0b40806
title: Complete Prerequisites to Connect to a Custom One-Time Password Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/custom_otp_provider_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.custom_otp_provider_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 307a087ec48659798c4ba770789b12d1807748dfc209193c46da75dd60e158de
description: To send a one-time password (OTP) via a custom provider, Salesforce calls an API that's hosted on your provider. To access this API, Salesforce must be able to make authenticated calls to your provider. Get started by retrieving authentication credentials from your provider and registering the provider's callout endpoint with Salesforce. To simplify and secure development, consider creating a named credential that stores the provider's credentials and callout endpoint in a single definition.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Complete Prerequisites to Connect to a Custom One-Time Password Provider

To send a one-time password (OTP) via a custom provider, Salesforce calls an API that's hosted on your provider. To access this API, Salesforce must be able to make authenticated calls to your provider. Get started by retrieving authentication credentials from your provider and registering the provider's callout endpoint with Salesforce. To simplify and secure development, consider creating a named credential that stores the provider's credentials and callout endpoint in a single definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18510e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18510e49 ">To configure remote site settings:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18510e49 ">Customize Application or Modify All Data</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18510e49 ">To view external credentials:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18510e49 ">View Setup and Configuration</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18510e49 ">To create, edit, or delete external credentials:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18510e49 ">Manage Named Credentials or Customize Applications</td>
          </tr>
        </tbody>
      </table>

## Get Authentication Credentials from Your Provider

To send a one-time password (OTP) via a custom provider, such as Telesign or Twilio, Salesforce uses your custom OTP delivery Apex handler to call an API that's hosted on your provider. To access this API, you must authenticate using credentials from the provider.

1. If you don't already have an account with the provider you want to use, create one.
2. From your provider, retrieve the credentials required to make an authenticated call to their messaging API. How you do this step depends on your provider.
    
    Here's the documentation about how to authenticate for a couple of common OTP providers.
    
    - [Twilio](https://www.twilio.com/docs/messaging/api)
    - [Telesign](https://developer.telesign.com/enterprise/docs/authentication#basic-authentication)

## Add the Provider's Messaging API Endpoint to Your Remote Site Settings

To allow your custom OTP delivery handler to send an HTTP POST request to your provider's messaging API, register the provider's messaging endpoint in your remote site settings.

1. Get the URL for your provider's messaging API, including the correct base URL and the endpoint for the resource you want to access. Use an endpoint that can send one-time passwords (OTPs). How you do this step depends on your provider.
    
    Here's the documentation for a few common OTP providers.
    
    - [Twilio](https://www.twilio.com/docs/messaging/api)
    - [Telesign](https://developer.telesign.com/enterprise/docs/sms-verify-api-overview)
2. Add the URL to your provider's [remote site settings](https://help.salesforce.com/s/articleView?id=xcloud.configuring_remoteproxy.htm&type=5&language=en_US).

## (Optional) Create a Named Credential

To simplify and secure your Apex development, create a named credential. The named credential stores your provider's messaging endpoint along with its authentication credentials in a single definition. How you create the named credential depends on the authentication protocol that your provider uses.

1. To create a named credential, first create an external credential and then link it to a named credential. See [Create Named Credentials and External Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_named_creds_and_ext_creds.htm&type=5&language=en_US) and find the steps for the authentication protocol that your provider uses.
    
    For example, if your provider uses the Basic authentication protocol, first [create a Basic authentication external credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_basic_auth_ext_cred.htm&type=5&language=en_US). Then, [create a named credential that connects to your external credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_named_credential.htm&type=5&language=en_US).
2. To make Apex callouts using the named credential, use the Automated Process User, which is a user account that comes with all Salesforce orgs. Make sure that this user can make callouts.
    
    1. [Create a permission set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US).
    2. [Enable external credential principals for the permission set](https://help.salesforce.com/s/articleView?id=xcloud.nc_enable_ext_cred_principal.htm&type=5&language=en_US).
    3. [Enable user external credentials for the permission set](https://help.salesforce.com/s/articleView?id=xcloud.nc_user_external_credentials.htm&type=5&language=en_US).
    4. To assign the permission set to the Automated Process User, run this code in the Apex developer console.
        
        ```sql
        insert new PermissionSetAssignment( AssigneeId = [SELECT Id FROM User WHERE alias = 'autoproc'].Id, 
        PermissionSetId = '<your permission set ID>' );
        ```
    
    The Automated Process User can now make callouts by using your named credential.