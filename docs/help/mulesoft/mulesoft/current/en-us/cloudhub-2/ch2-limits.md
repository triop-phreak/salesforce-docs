---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b5620a7b33d6ad6468dbfd2e85e6ef95012af0b074e451bdc9801bd44e42f99b
title: Limits in CloudHub 2.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub-2/ch2-limits.md
canonical_url: https://docs.mulesoft.com/cloudhub-2/ch2-limits
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9d87446550071cd73de98b18e39301b4aa4f4aef5d763fd31d4acd7af457f2c1
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
---
product: CloudHub 2.0
---

# Limits in CloudHub 2.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

CloudHub 2.0 imposes the following limits:

Environments per business group

150

Private spaces per organization

100

Connections per private space

5\. 10 if the connections are not redundant.

VPNs per private space

10

Transit gateway connections

5 per private space, depending on available network connection entitlements

HTTP header length (`maxHeaderLength`)

32K

Maximum HTTP request size

1 GB

Maximum HTTP request timeout

300 seconds

This is the read-request timeout, which is the maximum time the ingress controller waits to receive
the complete request from the client. This timeout is hardcoded and applies to both shared and
private spaces.

> [!NOTE] In private spaces, you can configure the read-response timeout (the time CloudHub 2.0
> waits for a response from your Mule application) up to 3600 seconds. For more information, see
> [Configure HTTP Requests and Read-Response Timeout](https://docs.mulesoft.com/cloudhub-2/ps-config-advanced#configure-http-requests-and-read-response-timeout).

Maximum ingress URI size

8 KB

Firewall rules (inbound)

300

Firewall rules (outbound)

300

Application size

Up to 350 MB

Application properties

300

Application property keys and values

1024 characters

Custom TLS contexts per private space

50

Maximum number of Client Certificates in a TLS Context

There is no limit on the number of client certificates, but there is a limit on the store file size.

A TLS Context can reference one keystore and one truststore, which have their respective file size
limits:

- Truststore maximum file size: 40960 bytes (40 KB)

- Keystore maximum file size for types JKS, JCEKS, PKCS12: 40960 bytes (40 KB).

- Keystore maximum file size for type PEM:

  - Certificate File: 4096 bytes (4 KB).

  - CA Path Certificate File: 28672 bytes (28 KB).

Ingress controller `content-length` in POST requests

0 or greater. `content-length` must be included in the POST request, even if the value is 0.

Anypoint Platform CloudHub 2.0 API rate limit

15 requests per second per remote IP address.

For information about limits in Exchange, see
[Asset Limits](https://docs.mulesoft.com/exchange/asset-versions#asset-limits).

> [!NOTE] Limits are subject to change.
