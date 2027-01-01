---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccb8f760d3590acd587f8a70615c7503d8a96b109f04dbdab6204f074e13948e
title: Distrusted Certificates in Tenant Trust Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_keys_trust_store_distrusted_certs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_keys_trust_store_distrusted_certs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 529218e359969ff312aea5b8dca79d375940db63c31cda5a9ef380ad6fc2fe40
description: If you upload root Certificate Authority (CA) certificates to your trust store, Salesforce can stop trusting some of them. Salesforce blocks, ignores, and flags distrusted certificates so that connections don't validate against roots that the industry no longer trusts.
products:
  - Security
release: "264"
---
# Distrusted Certificates in Tenant Trust Stores

If you upload root Certificate Authority (CA) certificates to your trust store, Salesforce can stop trusting some of them. Salesforce blocks, ignores, and flags distrusted certificates so that connections don't validate against roots that the industry no longer trusts.

## What Is a Distrusted Certificate?

A distrusted certificate is a Root Certificate Authority (CA) certificate that Salesforce no longer treats as a trusted source. Digital security operates on a chain of trust. Distrusting a root certificate causes a cascading failure: systems instantly treat every digital certificate down the line that relies on that root as untrusted.

## Why Certificates Are Distrusted

Salesforce distrusts a root certificate when the industry no longer trusts it typically because of a security compromise, compliance failure, or cryptographic aging. Since admins can upload their own root CA certificates to a tenant trust store, the risk is that a customer can upload a root the industry no longer trusts. Salesforce would then accept connections it shouldn’t.

## What Salesforce Does

When a certificate is invalid because it belongs to a compromised chain, Salesforce moves it to a blocklist and sets it’s status as Distrusted. Salesforce maintains a blocklist of distrusted root certificates, identified by an SHA-256 fingerprint. The blocklist applies when you view your trust store, when you upload a certificate, when Salesforce validates a connection.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17205e63">When</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17205e66">What Happens</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="When" class="slds-cell-wrap" style="vertical-align:top;" headers="d17205e63 ">You view the trust store</td>

            <td data-label="What Happens" class="slds-cell-wrap" style="vertical-align:top;" headers="d17205e66 ">
              <p>Salesforce shows this warning banner:</p>
              <p style="margin-bottom:0;"><code>You have one or more
                  distrusted certificates in your trust store. Delete those certificates and replace
                  them with a certificate from a trusted source.</code></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="When" class="slds-cell-wrap" style="vertical-align:top;" headers="d17205e63 ">You upload a blocklisted certificate</td>

            <td data-label="What Happens" class="slds-cell-wrap" style="vertical-align:top;" headers="d17205e66 ">
              <p>Salesforce rejects it and shows this error toast:</p>
              <p style="margin-bottom:0;"><code>Salesforce
                  doesn't trust this root certificate. Upload a trusted certificate
                  instead.</code></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="When" class="slds-cell-wrap" style="vertical-align:top;" headers="d17205e63 ">Salesforce validates a connection</td>

            <td data-label="What Happens" class="slds-cell-wrap" style="vertical-align:top;" headers="d17205e66 ">Salesforce ignores a blocklisted certificate that's already uploaded. </td>

          </tr>
        </tbody>
      </table>

## Blocklist Impact

- Connections that depend on a distrusted root can fail TLS (Transport Layer Security) validation.
- Connections that use other trusted roots aren't affected.
- Salesforce doesn't delete a stored distrusted certificate. It ignores it until you remove it.

- **[Replace a Distrusted Certificate](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_trust_store_replace_distrusted_certs.htm&release=264.0.0&type=5)**  
    If your trust store contains a distrusted certificate, delete it and upload a certificate from a trusted source. Replace the certificate before connections that depend on it fail.