---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 478f142a575495ed2df7b71ef1cdfda6afb4265d4b90f1996f615bcc9f2a1673
title: DpopProofHeader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/header/sforce-api-header-dpopproofheader.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-header-dpopproofheader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08cdbe35a36b406c99f15658ffc37613398cdf960bebbe5dace04fc490f3936a
products:
  - Salesforce Platform
---

# DpopProofHeader

Specifies the DPoP proof for a request that uses a DPoP-bound access token. Demonstrating Proof-of-Possession (DPoP) binds an OAuth access token to the client that requested it. Even if a threat actor steals the token, they can’t use it without the client’s private key.

DPoP is optional. It applies only when the external client app or connected app has the **Require DPoP (Demonstrating Proof-of-Possession)** setting enabled. For setup steps and proof generation, see [OAuth 2.0 DPoP Guide](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_dpop_guide.htm&type=5) in _Salesforce Help_.

Pass the DPoP-bound access token in [SessionHeader](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-header-sessionheader.md) without a `DPoP` prefix, and pass the proof in this header.

## API Calls

All calls, including utility calls.

## Fields

### `proof`

**Type:** string

**Description:** A signed DPoP proof JWT for this request. Generate a new proof for each request.

## Sample Code

This sample shows a SOAP request with a DPoP-bound access token in `SessionHeader` and a DPoP proof in `DpopProofHeader`.

```xml
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
  xmlns:urn="urn:partner.soap.sforce.com">
  <soapenv:Header>
    <urn:SessionHeader>
      <urn:sessionId>00DSG00000slUEr!AQEA...</urn:sessionId>
    </urn:SessionHeader>
    <urn:DpopProofHeader>
      <urn:proof>eyJ0eXAiOiJkcG9wK2p3dCIs...</urn:proof>
    </urn:DpopProofHeader>
  </soapenv:Header>
  <soapenv:Body>
    ...
  </soapenv:Body>
</soapenv:Envelope>
```

## Errors

If `DpopProofHeader` is missing or invalid, or the proof doesn’t match the access token, the call returns an `INVALID_AUTH_HEADER` fault. The same fault is returned whether `SessionHeader` contains a JWT-based access token or a session ID.
