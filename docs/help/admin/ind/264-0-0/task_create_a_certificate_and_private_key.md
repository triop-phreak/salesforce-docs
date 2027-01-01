---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f9cc538538563c80750ed9fbed0bd673e611433de06f79d8de067e56925e0fa
title: Create a Certificate and a Private Key
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_create_a_certificate_and_private_key.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_create_a_certificate_and_private_key.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8981b8ca5553e25bbe2d042729e0b564669f742510f6fae07c4494d0ccaffd5
description: Before you integrate Einstein Relationship Insights with Salesforce Files, create a certificate and a private key.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Certificate and a Private Key

Before you integrate Einstein Relationship Insights with Salesforce Files, create a certificate and a private key.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5244e39">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5244e39 ">To create, edit, and manage certificates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5244e39 ">Modify All Data and Customize Application</td>

          </tr>
        </tbody>
      </table>

- Either generate a self-signed certificate or use your own certificate.
    
    For more information, see [Create a Private Key and a Self-Signed Digital Certificate](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_auth_key_and_cert.htm?_ga=2.43114208.439795187.1656333652-1742453021.1655933163).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-einstein_relationship_insights-264-0-0-production-enus/13d5f9c9-68e2-4d78-a15f-e611d7cfba36/images/icon_important.png)
    
    Important Ensure that the certificates are in PEM form, and not DER.
- For a connected app to request access, integrate the app with the Salesforce API using the OAuth 2.0 JSON Web Token (JWT) bearer flow.
    
    The private key associated with the connected app is used to sign the certificate, and is also used in this flow to sign the JWT request.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-einstein_relationship_insights-264-0-0-production-enus/13d5f9c9-68e2-4d78-a15f-e611d7cfba36/images/icon_important.png)
    
    Important We recommend that you manually create or generate the certificate and the private key every year.