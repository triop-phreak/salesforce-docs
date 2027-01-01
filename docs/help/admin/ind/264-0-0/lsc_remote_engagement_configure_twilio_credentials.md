---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aef49a30d33193f1c0d96fb53ac1f6cc80354b6c2f0c125d155031ed92321e69
title: Configure Twilio Credentials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_remote_engagement_configure_twilio_credentials.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_configure_twilio_credentials.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed806c505dc519210bb9b8e44a486e799c87225e9148e00ff7b00eb7a1eae526
description: The Life Sciences Customer Engagement managed package includes the named and external credentials for Twilio. To finalize the setup, add authentication parameters such as the Twilio account ID, authorization token, API key, and secrets.
products:
  - Life Sciences
release: "264"
---
# Configure Twilio Credentials

The Life Sciences Customer Engagement managed package includes the named and external credentials for Twilio. To finalize the setup, add authentication parameters such as the Twilio account ID, authorization token, API key, and secrets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47927e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47927e66 ">To create, edit, or delete external credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47927e66 ">Manage Named Credentials or Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, search for and select **Named Credentials**.
2. Select **External Credentials**, and then select **Twilio External Credentials**.
3. In the Principals section, edit the Twilio credentials.
4. In the Authentication Parameters section, add these parameters.
    
     
    | Parameter Name | Parameter Value |
    | --- | --- |
    | `accountId` | Enter the Twilio account ID (Account SID). |
    | `authToken` | Enter the Twilio authorization token (Auth Token). |
    | `apiKey` | Enter the Twilio API key. |
    | `secret` | Enter the Twilio API secret. |
    | `awsAccessKeyId` | Enter the AWS S3 access key for reading the recording files. |
    | `awsSecret` | Enter the AWS S3 secret for reading the recording files. |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The awsAccessKeyId and awsSecret are required only if Twilio compositions are configured for storage on an external s3 bucket. If you use the s3 bucket, the policy for the access key requires read access to recording files.
5. Save your changes.
6. Create a permission set that provides access to Twilio credentials.
    1. Create a permission set.
    2. Select **External Credential Principal Access**, and then select **Edit**.
    3. Move **twilioExternalCredential - Twilio Credentials** from Available External Credential Principals to Enabled External Credential Principals, and then select **Save**.
    4. Select **Permission Set Overview**, and then select **Object Settings**.
    5. Select **User External Credentials**, and then select **Edit**.
    6. Turn on Read permissions, and then save your changes.
    7. Assign the permission set to users who work with video calls.

#### See Also

- [Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&language=en_US)
- [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US)