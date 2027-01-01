---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19f7942153058e18b1673aac2bce71c2fb4280764be97c794f311e4ecac571e5
title: Manage Contact Center Certificates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_manage_certificates.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_manage_certificates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30b27de4a6b78b32d8bebe8effb7b06a7049b3804b4cfc2007fb7938caba9c61
description: Salesforce uses certificates to help ensure the security of your Salesforce Voice (formerly Service Cloud Voice) contact center. If your certificate is about to expire, we let you know by email so you can replace it with a new certificate. Salesforce Voice supports certificates with up to 4,096-bit keys.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Manage Contact Center Certificates

Salesforce uses certificates to help ensure the security of your Salesforce Voice (formerly Service Cloud Voice) contact center. If your certificate is about to expire, we let you know by email so you can replace it with a new certificate. Salesforce Voice supports certificates with up to 4,096-bit keys.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d148439e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148439e71 ">To create, edit, and manage certificates</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148439e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To see how to manage contact center certificates for Salesforce Voice, watch the video.

When you create a Voice contact center with Amazon Connect, Salesforce creates a managed external client app that integrates Amazon Connect with Salesforce. Through SAML 2.0, the external client app and Salesforce (the identity provider) use a certificate to authenticate users. When you’re notified that a certificate is expiring soon, check whether it’s for your contact center. If it is, provide a replacement certificate.

For contact centers created before the Summer '26 release, Salesforce uses connected apps for single sign-on (SSO). To update the certificate for such contact centers, see [Manage Certificates for Contact Center Certificates created before Summer '26 Release](https://help.salesforce.com/s/articleView?id=service.voice_manage_certificates.htm&release=264.0.0&type=5 "For contact centers created before the Summer '26 release, Salesforce uses connected apps for single sign-on (SSO). For such contact centers, follow these steps to update the certificate.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_important.png)

Important

- The update process includes a brief period when single sign-on (SSO) is unavailable, so complete the update during a low-traffic time.
- While using an expired certificate with your contact center doesn’t break anything, it’s not a good security practice. Updating the certificate takes just a few minutes.

1. Check whether the expiring certificate is used by your Voice contact center.
    1. From Setup, in the Quick Find box, enter Voice, then select **Voice Settings**.
    2. Click the name of your contact center to open the Contact Center Details page.
    3. In the SAML Policies section, click the certificate listed to open its settings.
    4. Check the certificate’s expiration date. If it expires soon, it’s time to replace it.
2. Create a replacement certificate.
    1. From Setup, in the Quick Find box, enter Certificate, then select **Certificate and Key Management**.
    2. To create a certificate, click **Create Self-Signed Certificate**. For help, see [Generate a Self-Signed Certificate](https://help.salesforce.com/articleView?id=xcloud.security_keys_creating.htm&type=5&language=en_US).
3. Replace the certificate used by your identity provider.
    1. From Setup, in the Quick Find box, enter Identity, then select **Identity Provider**.
    2. Click **Edit**.
    3. In the dropdown, select the certificate that you just created and save your changes.
    4. On the Identity Provider page, click **Download Metadata** to download the metadata XML file.
4. Replace the certificate used by your contact center’s managed external client app.
    1. From Setup, in the Quick Find box, enter Voice, then select **Voice Settings**.
    2. Click the name of your contact center to open the Contact Center Details page.
    3. In the SAML Policies section, select the certificate that you just created and save your changes.
5. Update the certificate metadata in your AWS settings.
    1. Log in to the AWS Management Console.
    2. Click **IAM**, then select **Identity providers**.
    3. From the list of identity providers, select **SalesforceServiceVoiceIdp**.
    4. Click **Replace Metadata** and upload the XML file that you downloaded previously.
6. Verify that your contact center is using the new certificate.
    1. In Salesforce Setup, in the Quick Find box, enter Contact Centers, and select **Amazon Contact Centers**.
    2. Click **Telephony Provider Settings**.
    3. If your Amazon Connect Dashboard opens, you’re all set. If you see an error, something’s not right. Try walking through the steps again or contact Salesforce Customer Support for help.

If you have multiple Voice contact centers with telephony provided by Amazon Connect, complete these steps for each contact center.

## Manage Certificates for Contact Center Certificates created before Summer '26 Release

For contact centers created before the Summer '26 release, Salesforce uses connected apps for single sign-on (SSO). For such contact centers, follow these steps to update the certificate.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d148439e432">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148439e432 ">To create, edit, and manage certificates</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148439e432 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. Check whether the expiring certificate is used by your Voice contact center.
    1. From Setup, in the Quick Find box, enter Connected Apps, then select **Manage Connected Apps**.
    2. Click the app named **(Your contact center name) Connected App**.
    3. In the section named SAML Service Provider Settings, click the certificate listed in the Idp Certificate field to open the certificate settings.
    4. Check the certificate’s expiration date. If it expires soon, it’s time to replace it.
2. Create a replacement certificate.
    1. From Setup, in the Quick Find box, enter Certificate, then select **Certificate and Key Management**.
    2. To create a certificate, click **Create Self-Signed Certificate**. For help, see [Generate a Self-Signed Certificate](https://help.salesforce.com/articleView?id=xcloud.security_keys_creating.htm&type=5&language=en_US).
3. Replace the certificate used by your identity provider.
    1. From Setup, in the Quick Find box, enter Identity, then select **Identity Provider**.
    2. Click **Edit**.
    3. In the dropdown, select the certificate that you just created and save your changes.
    4. On the Identity Provider page, click **Download Metadata** to download the metadata XML file.
4. Replace the certificate used by your contact center’s connected app.
    1. From Setup, in the Quick Find box, enter Connected Apps, then select **Manage Connected Apps**.
    2. Click **Edit** next to the app named **(Your contact center name) Connected App**.
    3. In the Idp Certificate field, select the certificate that you just created and save your changes.
5. Update the certificate metadata in your AWS settings.
    1. Log in to the AWS Management Console.
    2. Click **IAM**, then select **Identity providers**.
    3. From the list of identity providers, select **SalesforceServiceVoiceIdp**.
    4. Click **Replace Metadata** and upload the XML file that you downloaded previously.
6. Verify that your contact center is using the new certificate.
    1. In Salesforce Setup, in the Quick Find box, enter Contact Centers, and select **Amazon Contact Centers**.
    2. Click **Telephony Provider Settings**.
    3. If your Amazon Connect Dashboard opens, you’re all set. If you see an error, something’s not right. Try walking through the steps again or contact Salesforce Customer Support for help.

If you have multiple Voice contact centers with telephony provided by Amazon Connect, complete these steps for each contact center.