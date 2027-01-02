---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41ecac69cc6fea870b84440ba655ffa37a81d38c6bc632ac36e9b110ddb7051d
title: Integrate Incoming Voice Call Creation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-integrate-incoming-call-creation.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-integrate-incoming-call-creation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48f15cd428e69327589d4fc299561055ca6b90b90fd693230ddccccc9c02cb64
products:
  - Service Cloud Voice
---

# Integrate Incoming Voice Call Creation

For inbound calls, when the telephony system receives the incoming call and prepares to route the call to a rep, the telephony system can invoke Salesforce Voice REST APIs to create the essential Voice Call record to represent the conversation.

You can use following REST endpoint: `https://{org_domain_name}.my.salesforce-scrt.com/telephony/v1`. For `org_domain_name`, specify the value as defined in [Set Up Single Sign-On](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-sso.md).

The Salesforce Voice REST APIs use JWT for authorization.

- Salesforce requires that a [JWT](https://jwt.io/) is signed using RSA SHA256, which uses an uploaded certificate as the signing secret.
- As part of your contact center setup, make sure the call center has been updated with the certificate you generated in [Generate a Self-Signed Certificate with OpenSSL](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-generate-certificate.md). The generated private key is used to sign the JWT bearer token payload.
- Store the private key so you can retrieve it whenever you generate a JWT token.
- The public key is saved in the call center information, whereas the private key is saved on the telephony provider side to sign the JWT bearer token. Ideally, the private key is never exposed on the network and stays on the server where it was generated.

For instructions on setting up authorization, see [Telephony Integration REST API Authorization](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_authorization.htm).

Once you have authorization set up, call the [Create VoiceCall](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm) REST API. Use the `callAttributes` parameter to ingest Interactive Voice Response (IVR) data into a VoiceCall record.

**See Also**

- [_Salesforce Voice with Telephony Providers Implementation Guide:_ Telephony Integration REST API Authorization](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_authorization.htm)
- [_Salesforce Voice with Telephony Providers Implementation Guide:_ Create VoiceCall](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm)
