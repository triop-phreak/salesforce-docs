---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 704cae2f520d0d50e83a9b292487b89efb0f72b5d72163888cafb2f8707967b4
title: Manage Expired Certificates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_keys_manage_expired_certificates.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_keys_manage_expired_certificates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89706856b65a3b11cdea394109dbab5caa856840470e4151e0e1de9ecd874cc4
description: When you’re notified that a certificate authority (CA) or self-signed certificate is expiring, or when your org no longer needs a certificate, manage certificate deletion appropriately.
products:
  - Security
release: "264"
---
# Manage Expired Certificates

When you’re notified that a certificate authority (CA) or self-signed certificate is expiring, or when your org no longer needs a certificate, manage certificate deletion appropriately.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61372e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61372e56 ">To create, edit, and manage certificates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61372e56 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Disposing expiring certificates in the right way helps prevent service disruptions due to inadequate security coverage. Before you delete a certificate, make sure that it isn’t used for any integrations or for single sign-on.

To comply with new CA/Browser Forum recommendations, certificate shelf life is being reduced. See [Certificates in Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_policy_and_rotation.htm&release=264.0.0&type=5 "Understand how certificates are used in Salesforce and how they expire. To prevent disruption and potential downtime, replace your certificates before they expire. Processes can stop working when a certificate expires, which can lead to outages.") to learn more.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important If the expiring certificate is the identity provider, single sign-on (SSO) doesn’t work after you delete it, and users must log in using their org credentials. To keep it easy for users to log in, reassign the identity provider to another certificate.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Certificate and Key Management**.
2. Each certificate is listed with its expiration date. To find the full certificate record, click the **Edit** link.
3. On the certificate info page, the Delete button is unavailable if an identity provider is using it. To confirm its availability, hover over the **Delete** option to display the identity provider status message.
4. Write down the value for the expiring certificate’s Label.
5. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Identity Provider**.
6. Verify that the label you wrote down is identical to the label in the Currently chosen certificate details section.
7. Verify that no records are listed under the Service Providers section of the page. If there’s a service provider listed, upload a new certificate to replace the expiring one.
8. With no service providers listed, click the **Disable** button at the top of the page.
9. Return to the Certificate and Key Management page.
10. The expired certificate has been released. To delete it, click the **Del** link on the **Certificate and Key Management** page. Or, click the **Edit** link to navigate to the full certificate record, and then click **Delete**

If necessary, upload or create another CA or self-signed certificate to replace the one that you deleted.

#### See Also

- [_Knowledge Article_: Replace an Expired Certificate in Single Sign-On Settings](https://help.salesforce.com/s/articleView?id=000386054&type=1&language=en_US)