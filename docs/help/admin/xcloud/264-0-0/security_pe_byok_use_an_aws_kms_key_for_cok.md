---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3af5c0a499dafc346a78abe6f1e82618a9d192baadc3013a8fc45a844617ec6
title: Optimize Security Using Named Credentials and Cache-Only Keys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_byok_use_an_aws_kms_key_for_cok.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_use_an_aws_kms_key_for_cok.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6af077d0b5e2e8c0b5b4309cdbc0b1bf152319aa16ec3a2010a97a291480ae52
description: You can use an externally managed key as your cache-only key. External credentials create a secure connection between Salesforce and your external-key repository. For optimal security, set up an external credential that uses a named principal to authenticate into your external service on behalf of all users authorized to manage key material. Salesforce recommends you use this method instead of a legacy named credential if you use an external key management service along with cache-only keys.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Optimize Security Using Named Credentials and Cache-Only Keys

You can use an externally managed key as your cache-only key. External credentials create a secure connection between Salesforce and your external-key repository. For optimal security, set up an external credential that uses a named principal to authenticate into your external service on behalf of all users authorized to manage key material. Salesforce recommends you use this method instead of a legacy named credential if you use an external key management service along with cache-only keys.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption, and the External Key Management Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14985e71">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14985e71 ">To create, edit, and delete named credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14985e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14985e71 ">To allow cache-only keys with BYOK:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14985e71 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Manage Encryption Keys</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14985e71 ">To generate, destroy, export, import, upload, and configure
              tenant secrets and customer-supplied key material:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14985e71 ">Manage Encryption Keys</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure to check the [Prerequisites and Terminology for Cache-Only Keys](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_cache_prereqisites.htm&release=264.0.0&type=5 "Shield Platform Encryption’s Cache-Only Key Service offers you more control over your key material. When you use cache-only keys, you control more of the key-management tasks. Before you start using the service, review how to create and host your key material in a way that’s compatible with Salesforce’s BYOK service. Also review several important terms relevant to the Cache-Only Key Service"). When you use a credential based on a named principal with your cache-only key, you provide both the location and the unique identifier for your key, so have those values ready before you begin.

To complete this process you will need the location URL and the unique ID of the external key. Please create your key material in your external KMS, and obtain the URL and ID before proceeding.

See [Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&type=5&language=en_US).

## 1\. Configure an External Credential

The external credential provides the external KMS the authentication to supply a key to your org.

1. In Setup, in the Quick Find box, enter Named Credentials, and then select **Named Credentials**.
2. Click **External Credentials**.
3. Enter a label and name for the external credential.
4. From the Authentication Protocol dropdown list, select a protocol type. See [Authentication Protocols for Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_auth_protocols.htm&type=5&language=en_US).
    
    ![New external credential dialog box showing authentication protocols.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/security_pe_new_external_credential.jpg)
5. Save the new external named credential. Salesforce shows the properties page for your new named credential.

Leave the properties page open and then go on to configure an external named principal.

## 2\. Configure an External Named Principal

The external named principal links an external credential to a permission set, so your org can make callouts by using the named credential.

1. If you aren’t there already, open the properties page for the external credential for which you want to create a named principal.
2. In the Principals box, click **New**.
3. Enter a parameter name and leave the rest of the values as is.
    
    ![New external credential dialog box.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/security_pe_new_external_named_principal.jpg)
4. Save the new external named principal.

Next, create the linking permission set.

## 3\. Create a Permission Set for the Named Principal

The members of the permission set can access the named principal.

Review [Enable External Credential Principals](https://help.salesforce.com/s/articleView?id=xcloud.nc_enable_ext_cred_principal.htm&type=5&language=en_US) for details on creating a permission set for a named principal.

1. In Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Select **New**.
3. Enter a label and an API name for the permission set.
4. Save the permission set.
    
    Salesforce shows the properties page for your new permission set.
5. While you're here, get the ID of the permission set from the browser address bar. You need the permission set ID later when you assign users.
    
    The permission set ID is everything to the right of `%2F` in the URL:
    
    ![Identify the ID of the permission set.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/security_pe_grab_perm_set_id.jpg)
6. To show the principal access properties, select **External Credential Principal Access**.
7. In the External Credential Principal Access section, click **Edit**.
    
    Salesforce shows the external principal chooser.
    
    ![Choose the external principal that will have access.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/security_pe_new_cred_prin_access.jpg)
8. Select the principal that you want to use, click **Add**, and then save your changes.

Next, assign the Automated Process user (`autoproc`) to the permission set.

## 4\. Assign the autoproc User to the Permission Set

To assign the Automated Process user (`autoproc`) to the permission set, run a query on your org. You can use your preferred development environment. Always run a query to make this assignment, because you can’t assign the `autoproc` user via the UI.

1. Open your preferred development environment that has access to your Salesforce org.
2. Prepare the query as shown in this example. In place of `permission_set_id`, enter the permission set ID that you got when you created the permission set.
    
    ```
    insert new PermissionSetAssignment(
      AssigneeId = [SELECT id FROM User where alias = 'autoproc'].Id,
      PermissionSetId = 'permission_set_id'
    );
    ```
3. Execute the query.
    
    If your dev environment is set up properly, the result is `Success`.
4. To verify the assignment, return to your permission set property page, and then click **Manage Assignments**.
    
    The Automated Process user is the only account assigned to the permission set.

Next, create the named credential.

## 5\. Create a Named Credential for the Cache-Only Key

The named credential specifies the URL of a callout endpoint and its required authentication parameters in one definition.

1. In Setup, in the Quick Find box, enter Named Credentials and then select **Named Credentials**.
2. Click **New**.
3. Enter values for the credential label and name.
4. In the URL field, enter the URL value that you saved earlier that locates the external key.
5. In the External Credentials field, enter the name of the external credential you created previously.
    
    ![New named credential dialog box.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/security_pe_new_named_credential.jpg)
    
    For guidance on the other New Named Credentials parameters, see [Create or Edit an External Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_external_credential.htm&type=5&language=en_US).
6. Save the new credential.
    
    In the Named Credentials list, your new credential has a type which isn’t Legacy. (Named credentials with no named principal are Legacy named credentials.)
    
    ![Named credentials listing showing credential type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/security_pe_named_cred_listing.jpg)

Next, finish this process and create the cache-only key.

## 6\. Use the Named Credential with a New Cache-Only Key

Define the cache-only key object that represents the external key.

1. In Setup, in the Quick Find box, enter Key Management, and then select **Key Management**.
2. Click **BYOK**.
    
    Salesforce shows the Bring Your Own Key page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note If you're asked for a certificate, create or select a self-signed or CA-signed certificate. See [Generate a BYOK-Compatible Certificate](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_generate_cert.htm&release=264.0.0&type=5 "To encrypt data in Salesforce with Bring Your Own Key (BYOK) key material for any feature, such as field-level encryption or Search Encryption, use Salesforce to generate a 4096-bit RSA certificate. You can generate a self-signed or certificate-authority (CA) signed certificate. Each BYOK-compatible certificate’s private key is encrypted with a derived, org-specific tenant secret key.").
3. From the Choose Certificate dropdown list, select a BYOK-compatible certificate.
4. Select **Use a Cache-Only Key**.
5. Enter the unique identifier for the external key as provided by the KMS that you created previously.
6. From the Named Credential dropdown list, select the named credential that you created earlier.
    
    ![Configure a cache-only key callout connection on the Key Management page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/security_pe_cache_only_key_check.jpg)
    
    Salesforce checks the connection to the endpoint specified by the named credential. If Salesforce can reach the endpoint, the key specified for the unique key identifier becomes the active key. All data marked for encryption by your encryption policy is encrypted with your cache-only key.
    
    If Salesforce can’t reach the specified endpoint, it displays an error to help you troubleshoot the connection.
7. When Salesforce can reach the endpoint, save your work.