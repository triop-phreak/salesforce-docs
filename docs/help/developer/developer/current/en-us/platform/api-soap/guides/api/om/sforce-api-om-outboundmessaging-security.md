---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 111667702d28345d8ee8675cc2c5d847dd5f71e8d3fda10b56c8628439240f06
title: Considerations for Security
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/om/sforce-api-om-outboundmessaging-security.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-om-outboundmessaging-security.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3c8676e45149a4bfafba02fe2b1641facd7b76a9a8b2493ce7ceb5cc274db36
products:
  - Salesforce Platform
---

# Considerations for Security

To use outbound messaging, ensure that no third party can send messages to the endpoint while pretending to be from Salesforce:

- Lock down the client application’s listener to accept requests only from Salesforce IP ranges. While this action guarantees that the message came from Salesforce, it doesn’t guarantee that another customer isn’t pointing to your endpoint and sending messages. For an up-to-date list of Salesforce IP ranges, see [https://help.salesforce.com/articleView?id=000321501&type=1&mode=1](https://help.salesforce.com/articleView?id=000321501&type=1&mode=1)
- Use SSL/TLS. Using SSL/TLS provides confidentiality while data is transported across the internet. Without it, a malicious third party can eavesdrop on your data. This issue is especially important if you pass data with privacy requirements and you pass a `SessionId` with the message. Also, we authenticate the certificate presented on connection, ensure that it is from a valid Certificate Authority, and check that the domain in the certificate matches the one Salesforce is trying to connect. This validation prevents us from communicating with the wrong endpoint.
- When you select **Send Session ID**, only HTTPS is supported for the endpoint URL to ensure secure transmission of the session ID. For managed and unmanaged packages created before Spring ’19 with this option but without an HTTPS endpoint, subscribers can still install them. Starting in Spring ’19, you can’t create packages with insecure outbound message options.
- The `SessionId` included in the outbound message is scoped only for API requests and doesn’t apply to UI requests.
- If the configuration of your application (endpoint) server's SSL/TLS allows, validate the identity of the Salesforce server when it takes the role of a client to your server, using the Salesforce client certificate. For instructions to download the certificate, see [Downloading the Salesforce Client Certificate](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-om-outboundmessaging-setting-up.md#downloading-the-salesforce-client-certificate).
- The organization `Id` is included in each message. For more information about the Id field type, see [ID Field Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/field_types.htm#i1435616). In your client application, validate that messages contain your organization `Id`.
