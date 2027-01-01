---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de68e2bbde0c109571cea914016de02d54ca924d3f712103971444dd20c01c66
title: Generate a Certificate Signed by a Certificate Authority
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_keys_uploading_signed_cert.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_keys_uploading_signed_cert.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d6783f9187c6f6ec5fa9a9dced1efea6104e54cd39f77fdfca0455b70d8dc54
description: A certificate authority-signed (CA-signed) certificate can be a more authoritative way to prove that your org’s data communications are genuine. You can generate this type of certificate and upload it to Salesforce.
products:
  - Security
release: "264"
---
# Generate a Certificate Signed by a Certificate Authority

A certificate authority-signed (CA-signed) certificate can be a more authoritative way to prove that your org’s data communications are genuine. You can generate this type of certificate and upload it to Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105930e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105930e58 ">To create, edit, and manage certificates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105930e58 ">Manage Certificates</td>

          </tr>
        </tbody>
      </table>

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Certificate and Key Management**.
2. Select **Create CA-Signed Certificate**.
3. Enter a descriptive label for the Salesforce certificate.
    
    Admins use this name when viewing certificates.
4. Enter a unique name. You can accept the name that’s populated based on the certificate label you enter.
    
    This name can contain only underscores and alphanumeric characters. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. Use this unique name when referring to the certificate via the Lightning Platform API or Apex.
5. Select a key size for your certificate and keys.
    
    For securing data in transit via Transport Layer Security (TLS), we recommend using the default 2048-bit key size. For situations that require stronger keys, use a 3072-bit or 4096-bit key. For Shield Platform Encryption’s Bring Your Own Key service, use a 4096-bit key.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)
    
    Note After you save a Salesforce certificate, you can’t change its type or key size.
6. Enter this information.
    
    These fields combine to generate a unique certificate.
    
     
    | Field | Description |
    | --- | --- |
    | Common Name | The fully qualified domain name of the company requesting the signed certificate, generally of the form http://www.mycompany.com. |
    | Email Address | The email address associated with this certificate. |
    | Company | Either the legal name of your company or your legal name. |
    | Department | The branch of your company that uses the certificate, such as marketing or accounting. |
    | City | The city where the company resides. |
    | State | The state where the company resides. |
    | Country Code | A two-letter code indicating the country where the company resides. For the United States, the value is US. |
7. Save your work.
    
    Salesforce automatically generates the certificate and corresponding keys.
8. Find your new certificate from the certificates list, then select **Download Certificate Signing Request**.
    
    Downloaded certificate signing requests have .csr extensions.
9. Send the certificate request to the certificate authority of your choice.
10. After the certificate authority sends back the signed certificate, go back to Certificate and Key Management, select the name of the certificate, then select **Upload Signed Certificate**.
    
    The CA-signed certificate must match the certificate created in Salesforce. If you try to upload a different CA-signed certificate, the upload fails.
11. To complete the upload process, save your work.

After you upload the CA-signed certificate, the status of the certificate changes to Active and you can use it.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_tip.png)

Tip To edit a certificate that you uploaded, upload it again. Published site domains are republished if they have at least one Salesforce Site or Experience Cloud site. The certificate record’s expiration date is updated to the expiration date of the newly uploaded certificate.

Keep these CA-signed certificate management tips in mind.

- You can have up to 50 certificates.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)
    
    Note Some business processes require more certificates than others. If you require more than 50 certificates, contact Salesforce Customer Support.
- After you create a CA-signed certificate, the CA vendor controls the certificate’s lifespan. Certificate lifespans are being reduced in phases. See [Certificates in Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_policy_and_rotation.htm&release=264.0.0&type=5 "Understand how certificates are used in Salesforce and how they expire. To prevent disruption and potential downtime, replace your certificates before they expire. Processes can stop working when a certificate expires, which can lead to outages.").
- If you use the “Serve the domain with the Salesforce Content Delivery Network (CDN)” HTTPS option, the Salesforce CDN partner automatically renews the certificate.