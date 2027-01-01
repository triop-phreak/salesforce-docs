---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a7fc40410af920ec02597cfd494763e938fba789931b4ce61bff029fc98f9d2
title: Configure Your Cache-Only Key Callout Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_byok_cache_callout.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_cache_callout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27e806779b2fb1f3561a88c765954494d4a7e3fed16c3e19a2cdbe0de43ad2c8
description: Use a named credential to specify the endpoint for your callout, and identify the key that you want to fetch from your endpoint.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Configure Your Cache-Only Key Callout Connection

Use a named credential to specify the endpoint for your callout, and identify the key that you want to fetch from your endpoint.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption, and the External Key Management Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d167825e71">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167825e71 ">To create, edit, and delete named credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167825e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167825e71 ">To allow cache-only keys with BYOK:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167825e71 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Manage Encryption Keys</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167825e71 ">To generate, destroy, export, import, upload, and configure
              tenant secrets and customer-supplied key material:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167825e71 ">Manage Encryption Keys</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Some endpoints support legacy named credentials, and others require named principal-based named credentials. This topic doesn’t show you how to configure a named principal-based credential. See [Use a Named Principal-Based Credential for a Cache-Only Key](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_use_an_aws_kms_key_for_cok.htm&release=264.0.0&type=5 "You can use an externally managed key as your cache-only key. External credentials create a secure connection between Salesforce and your external-key repository. For optimal security, set up an external credential that uses a named principal to authenticate into your external service on behalf of all users authorized to manage key material. Salesforce recommends you use this method instead of a legacy named credential if you use an external key management service along with cache-only keys.").

1. Make sure that your org has an active Fields and Files (Probabilistic) key, either Salesforce-generated or customer-supplied.
    - From Setup, in the Quick Find box, enter **Encryption Settings**, and then select **Encryption Settings**. Turn on **Generate Initial Probabilistic Tenant Secret**.
    - From Setup, in the Quick Find box, enter Key Management, and then select **Key Management**. Select the **Fields and Files (Probabilistic)**tab, and then click **Generate Tenant Secret**.
2. From Setup, in the Quick Find box, enter Named Credential, and then select **Named Credential**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)
    
    Tip A named credential provides an authenticated callout mechanism through which Salesforce can fetch your key material. Because named credentials are allowlisted, they’re a secure and convenient channel for key material stored outside of Salesforce.
    
    Learn more about named credentials, how to define a named credential, and how to grant access to authentication settings for named credentials in Salesforce Help.
3. Create a named credential. Specify an HTTPS endpoint from which Salesforce can fetch your key material.
4. From Setup, in the Quick Find box, enter Encryption Settings, and then select **Encryption Settings**.
5. In the Advanced Encryption Settings section, turn on **Allow Cache-Only Keys**.
    
    You can also enable the Cache-Only Key Service programmatically. For more information, see [EncryptionKeySettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_encryptionkeysettings.htm) in the Metadata API Developer Guide.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note If you turn off **Allow Cache-Only Keys**, data that’s encrypted with cache-only key material remains encrypted and Salesforce continues to invoke secured callouts. However, you can’t modify your cache-only key configuration or add new ones. If you don’t want to use cache-only keys, rotate your key material to use customer-supplied (BYOK) key material. Then synchronize all your data, and turn off **Allow Cache-Only Keys**.
6. From Setup, in the Quick Find box, enter Platform Encryption, and then select **Key Management**.
7. In the Key Management Table, select a key type.
8. Click **Bring Your Own Key**.
9. Select a BYOK-compatible certificate from the Choose Certificate dropdown.
10. Select **Use a Cache-Only Key**.
11. For Unique Key Identifier, enter your KID—the unique key identifier for your data encryption key. Your identifier can be a number, a string (2018\_data\_key), or a UUID (982c375b-f46b-4423-8c2d-4d1a69152a0b).
12. In the Named Credential dropdown, select the named credential associated with your key. You can have multiple keys associated with each named credential.
    
    ![Configure a cache-only key callout connection on the Key Management page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/cache_only_key_configure.png)
    
    Salesforce checks the connection to the endpoint specified by the named credential. If Salesforce can reach the endpoint, the key specified for the Unique Key Identifier becomes the active key. All data marked for encryption by your encryption policy is encrypted with your cache-only key.
    
    If Salesforce can’t reach the specified endpoint, an error displays to help you troubleshoot the connection.

Cache-only key status is recorded as Fetched on the Key Management page. In Enterprise API, the TenantSecret Source value is listed as Remote.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)

Tip You can monitor key configuration callouts in the Setup Audit Trail. When a callout to an active or archived cache-only key is successful, the Setup Audit Trail logs an Activated status. Individual callouts aren’t monitored in Setup Audit Trail.

#### See Also

- [Object Reference for Salesforce and Lightning Platform: RemoteKeyCalloutEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/api/sforce_api_objects_remotekeycalloutevent.htm)