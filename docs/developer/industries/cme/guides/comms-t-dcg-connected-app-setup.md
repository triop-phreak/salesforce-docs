---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4586bc7b5f0658c435ca0af5cb9a6ac8b32ebece3f238921251666a03e0958a6
title: DCG Connected App Setup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-dcg-connected-app-setup.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-dcg-connected-app-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f592b8bfc55f1083374cf9e4f38528e1cc5f579ae92034c5112a7adbe09acacb
products:
  - Industry Solutions
---
# DCG Connected App Setup

This topic guides you through the creation of a Salesforce Connected Application to be used by the Digital Commerce Gateway (also known as DCG application, formerly known as Vlocity Digital Commerce Tier - VDCT).

**note:** The documentation in this section applies only to customers who have purchased the Digital Commerce Gateway license. The instructions provided don't work without the Digital Commerce Gateway license.

The DCG Connected App Setup process is required during these events:

- Initial DCG setup.

- Integration of an existing DCG environment with a different Salesforce organization.

- Re-integration after a sandbox refresh where the connected application must be recreated.

## Prerequisites

To create the connected application, you must have an admin account within the Salesforce organization. The callback URL to configure in the connected application will differ depending on the type of Salesforce instance used (test or standard),

- For sandbox / test instances: https://test.salesforce.com/services/oauth2/success

- For production / standard instances: https://login.salesforce.com/services/oauth2/success

The DCG application relies on the OAuth2.0 JWT Bearer Token authentication flow which requires a private key and certificate to work. Vlocity creates them and provides you with the public certificate to add to the connected application at a later stage. You do not need this certificate to create the connected application.

DCG requires a dedicated user who is authorized to use the connected application. The user must be assigned to a Profile with sufficient permissions for the DCG application to work. The “System Administrator” profile is the recommended one for DCG; however, its permissiveness is generally not recommended for production environments.

## Creating the application

To create the connected application, see [Create a Connected App](https://help.salesforce.com/articleView?id=connected_app_create.htm).

After you reach the application creation page, configure it as follows:

- Provide a name for the application similar to: “Digital Commerce Application - {ENV}” (replacing {ENV} with the appropriate environment name / nickname).

- Provide an email address where you can receive notifications related to the connected application.

- Check **Enable OAuth settings**.

- Fill in the Callback URL (refer to the Prerequisites section above for possible values).

- For now, skip setting **Use digital signatures** until after setup when Vlocity has sent you the connected application certificate.

- Add the following Oauth Scopes (or permissions) to the **Selected Oauth Scopes**:

  - API

  - refresh_token, offline_access

For example:

![DCG Connected App Setup](https://developer.salesforce.com/docs/media/dcg_connected1.png)

![DCG Connected App Setup - Configure](https://developer.salesforce.com/docs/media/dcg_connected2.png)

## Authorize the User to Access the Connected Application

DCG requires a user who is authorized to use the connected application. This user must be assigned to a Profile with sufficient permissions for the DCG application to work. The “System Administrator” profile is the most commonly used.

## Send the Connected Application Information to Vlocity

Update the ticket with the following required information from the Connected Application:

- The Salesforce username authorized in the application

- The Connected Application API Oauth Consumer Key

**note:** It is not necessary to send either the Salesforce password for the username or the Connected Application API Oauth Consumer Secret.

## Upload the Public Certificate to the Connected Application

After Salesforce has finalized the creation of your environment and has sent you the public certificate, proceed with the post-setup instructions here.

The public certificate may be sent to you in PEM or DER format. Both are accepted by Salesforce Connected Applications. When the certificate is nearing expiration, a new one is generated and provided to you by Salesforce.

To add or replace the certificate, follow these steps:

1.  Log in to the Salesforce Org and navigate to **Setup**

2.  Navigate to **Menu > Create > Apps > Connected Apps**.

3.  Locate the app you created for this environment.

4.  Click on the **Edit** link for your App

5.  Locate and check the setting **Use digital signatures** in the API section.

6.  Click **Browse…** and upload the public certificate file you received from Salesforce.

7.  Click **Save**.

    ![Upload the public certificate to the connected application](https://developer.salesforce.com/docs/media/dcg_6.png)

    You can display the certificate’s properties using the following command (subject, issuer and expiration date):

    ```nolang
    > openssl x509 -in myenv-connected-app-public-certificate.pem -subject -dates -issuer -noout

    Example output:
    subject=C=US, ST=CA, L=SANFRANSISCO, O=Devops, OU=IT Department, CN=myenv.vlocity.salesforce.com
    notBefore=Apr 15 16:36:15 2022 GMT
    notAfter=Apr 15 16:36:15 2023 GMT
    issuer=C=US, ST=CA, L=SANFRANSISCO, O=Devops, OU=IT Department, CN=myenv.vlocity.salesforce.com
    ```
