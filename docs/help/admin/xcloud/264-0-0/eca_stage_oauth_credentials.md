---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 830d1f4d58d0d1844730f3bdb8f6e6ebf570047ca0a17a3d6d708f751ee80739
title: Stage, Rotate, and Delete OAuth Credentials for a Local External Client App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/eca_stage_oauth_credentials.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.eca_stage_oauth_credentials.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e811b4cbf3ec4a1ac4a8a0724e670a18e5e7730a8602d69f7f9fb79f196ece9a
description: Use the OAuth Staged Credentials Connect REST API endpoint to manage the OAuth key and secret for a local external client app. The API can be used to stage, view, rotate, or delete OAuth credentials.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Stage, Rotate, and Delete OAuth Credentials for a Local External Client App

Use the OAuth Staged Credentials Connect REST API endpoint to manage the OAuth key and secret for a local external client app. The API can be used to stage, view, rotate, or delete OAuth credentials.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41605e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41605e74 ">To stage, rotate, and delete OAuth credentials.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41605e74 ">External Client App Developer and View Client Secret</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure these prerequisites are met.

- You must have a valid [access token](https://help.salesforce.com/s/articleView?language=en_US&id=xcloud.remoteaccess_access_tokens.htm).
- Allow access to External Client App consumer secrets via REST API must be turned on in External Client App Settings.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)

Note This workflow doesn't apply to packaged external client apps. Only local external client apps can use the OAuth Staged Credentials Connect REST API endpoint to manage OAuth key and secret.

This procedure uses cURL examples, but you can use other tools. To familiarize yourself with cURL, see [Using cURL](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/quickstart_using_curl.htm) in the REST API Developer Guide. The cURL examples use placeholder text for `access_token`, `external_client_app_identifier`, `consumer_id`, and `staged_credential_id`. Replace these terms with the relevant values for your external client app credentials.

1. To retrieve the external client app's ID, submit a call to the [OAuth Usage](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_usage.htm) endpoint.
    
    ```
    curl --silent 'https://MyDomainName.my.salesforce.com/services/data/v65.0/
    apps/oauth/usage' -H 'Authorization: Bearer access_token' -H 'Accept:
    application/json' -H 'Content-Type: application/json' | jq .
    ```
    
    The output of this request includes an identifier, which is used in the next call.
    
    ```
    "identifier": "external_client_app_identifier"
    ```
2. To retrieve the staged resource ID, configure the cURL and submit a call to the [OAuth Credentials by App ID](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_credentials_by_app_id.htm) endpoint.
    
    ```
    curl --silent 'https://MyDomainName.my.salesforce.com/services/data/v65.0/ 
    apps/oauth/credentials/external_client_app_identifier' -H 'Authorization: 
    Bearer access_token' -H 'Accept:
    ```
    
    The output of this request includes a staged credentials URL, which is used in the next call. It includes the identifier from the first response and a consumer ID, followed by `/staged`.
    
    ```
    "stagedCredentialsURL": "services/data/v65.0/apps/oauth/
    credentials/external_client_app_identifier/consumer_id/staged"
    ```
3. To retrieve the current staged credentials, configure the cURL and submit a call to the [OAuth Staged Credentials](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_oauth_credentials_staged_credentials.htm) endpoint.
    
    ```
    curl --silent 'https://MyDomainName.my.salesforce.com/services/data/v65.0/
    apps/oauth/credentials/external_client_app_identifier/consumer_id/staged'
    -H 'Authorization: Bearer access_token' -H 'Accept: application/json' 
    -H 'Content-Type: application/json' | jq .
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)
    
    Note The output of this request includes the credential state. The options are Active, Rotated, or Expired. If there is a staged credential, the credentials must be rotated or deleted before new credentials can be staged. Staged credentials expire after 30 days unless they are deleted first.
4. To stage credentials, submit a POST call to the [OAuth Staged Credentials](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_oauth_credentials_staged_credentials.htm) endpoint.
    
    ```
    curl --silent -X POST 'https://MyDomainName.my.salesforce.com/services/
    data/v65.0/apps/oauth/credentials/external_client_app_identifier/ 
    consumer_id/staged' -H 'Authorization: Bearer access_token' -H 
    'Accept: application/json' -H 'Content-Type: application/json' | jq .
    ```
    
    The output of the OAuth Credentials call includes a URL which is used in the call to rotate or delete staged credentials. The URL includes the external client app identifier and the consumer ID followed by /staged and finally the staged credentials resource ID.
    
    ```
    "id": "staged_credential_id"
    ```
5. To rotate the staged credentials, configure the cURL and submit a PATCH call to the OAuth Credentials endpoint.
    
    ```
    curl --silent -X PATCH 'https://MyDomainName.my.salesforce.com/services/
    data/v65.0/apps/oauth/credentials/external_client_app_identifier/
    consumer_id/staged/staged_credential_id' -H 'Authorization: Bearer
    access_token' -H 'Content-Type: application/json' -d '{ "command":
    "rotate" }' | jq .
    ```
6. To delete the staged credentials, configure the cURL and submit a DELETE call to the [OAuth Staged Credentials ID](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_oauth_credentials_staged_credentials_id.htm) endpoint.
    
    ```
    curl --silent -X DELETE 'https://MyDomainName.my.salesforce.com/services/
    data/v65.0/apps/oauth/credentials/external_client_app_identifier/
    consumer_id/staged/staged_credential_id' -H 'Authorization: Bearer
    access_token' -H 'Accept: application/json' -H 'Content-Type:
    application/json'
    ```