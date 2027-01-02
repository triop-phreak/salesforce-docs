---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8cdfe87340dd2dd822544880fb6fcd21b1fc148592351feb3eccb1c6cd421a8f
title: Telephony Integration REST API Authorization for Agentforce Voice
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-rest-authorization-afv.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-authorization-afv.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2866ec9393be11f7fd874c70650df2f161f2a73457f163fa8590d8d2c297758
products:
  - Service Cloud Voice
---

# Telephony Integration REST API Authorization for Agentforce Voice

Partners integrating with Agentforce Voice over SIP or Dynamic Routing authorize Telephony Integration REST API requests with a partner-signed JSON Web Token (JWT).

Salesforce verifies a partner-signed JWT on each request. You paste the X.509 certificate to the Agentforce Voice channel that you own. There's no client secret and no OAuth exchange. A signed JWT is the bearer token.

To authorize your requests, set up an Agentforce Voice channel and register your certificate, and then mint and send a signed JWT on each request.

If you're integrating a call center or Service Cloud Voice contact center instead of Agentforce Voice, see [Telephony Integration REST API Authorization](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-authorization.md).

## Set Up an Agentforce Voice Channel and Register Your Certificate

Before you mint a JWT, set up an Agentforce Voice channel and register your X.509 certificate.

1.  From Setup, in the Quick Find box, enter `Agentforce Voice Setup`, and then select **Agentforce Voice Setup**.

2.  Click **New Channel** to [create a new channel](https://help.salesforce.com/s/articleView?id=ai.agent_voice_channel_sip.htm&type=5), and select **Agentforce Voice (AFV)—SIP / Dynamic Routing** as the channel type.

3.  Choose a **Channel Name**, the developer-facing API name, not the display label.

    The name must be alphanumeric with underscores only, must be unique within the org, and can't be renamed after creation. For example, `acme_voice_prod`.

    Salesforce stores the channel name on the underlying record as `channelDeveloperName`. This is the exact value that you put in the sub claim of every JWT that you sign for this channel. Salesforce uses `channelDeveloperName` to look up the certificate to verify the token. Note that customers see the Channel Name, not the Channel Developer Name. The two can differ.

    **note:** The `sub` claim is the channel developer name, not the E.164 phone number. Each channel supports a single phone number at a time. The developer name identifies the channel, and the signing key you use is scoped to that channel.

4.  [Generate an X.509 certificate](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-generate-certificate.html) for your integration.

    ```nolang
    -----BEGIN CERTIFICATE-----
    MIIDOTCCAiGgAwIBAgIUB2IXJxCf3/Tsoid48c/EXNF46hAwDQYJKoZIhvcNAQEL...
    -----END CERTIFICATE-----
    ```

5.  In Public Key, paste a valid X.509 certificate. Don't paste a public key or private key.

6.  Click **Save**.

    ![Channel detail page with the Public Key field under Messaging Settings](https://developer.salesforce.com/media/voice-dev-guide/voice_afv_public_key_upload.png)

    You can update the certificate at any time to rotate it. The new certificate takes effect within a few minutes as caches expire. Rotate the certificate at least annually.

7.  Mint and send a signed JWT.

## Mint and Send a Signed JWT

After your channel and certificate are in place, mint a JWT for each request and send it as a bearer token.

1.  Construct a JSON claims set for the JWT.

    | Claim   | Required | Value                                                                                                                                                                                                                                                                                                                             |
    | ------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
    | `iss`   | Yes      | Your Salesforce org ID (18-character).                                                                                                                                                                                                                                                                                            |
    | `sub`   | Yes      | The channel name you chose during setup (`channelDeveloperName`).                                                                                                                                                                                                                                                                 |
    | `iat`   | Yes      | Issued-at time, in seconds since the Unix epoch.                                                                                                                                                                                                                                                                                  |
    | `exp`   | Yes      | Expiry, in seconds since the Unix epoch. Unlike the call center or Service Cloud Voice JWT, this expiration isn't capped at 24 hours. Choose a lifetime that matches your key-rotation policy. We recommend short-lived tokens (minutes to a few hours) minted per call or per session.                                           |
    | `roles` | Yes      | The literal string `voiceagent`. This private body claim is how Salesforce recognizes the token as an Agentforce Voice partner token and routes it to the Agentforce Voice public-key lookup. Any other value, or an absent claim, is treated as a call center or Service Cloud Voice token, fails key lookup, and returns a 401. |

    **note:** SIP headers (`X-SF-Org-Id`) and the SIP WebSocket JWT use the 15-character org ID. Don't reuse this token for SIP.

    Example claims set:

    ```javascript
    {
      "iss": "00Dxx0000001gPAEAY",
      "sub": "acme_voice_prod",
      "iat": 1785312000,
      "exp": 1785315600,
      "roles": "voiceagent"
    }
    ```

2.  Sign the token with your private key using RS256.

    RS256 is the only signing algorithm that Salesforce accepts for this channel type.

3.  Send the signed JWT in the standard HTTP `Authorization` header on every request.

    ```nolang
    Authorization: Bearer <your-signed-jwt>
    ```

    Don't embed the private key in shipped client code or store it in a repository. Treat it like a database password.

On every request, Salesforce checks that:

- The signing algorithm is RS256.
- The `roles` claim equals `voiceagent`, which routes the request to the Agentforce Voice key lookup instead of the call center key lookup.
- The channel is found by (`iss`, `sub`) and its saved certificate is read.
- The signature verifies against that certificate.
- The `exp` claim hasn't passed.

Salesforce stamps requests that pass all checks with the `ROLE_AFV_PARTNER` role. Only Agentforce Voice-eligible endpoints accept this role; calls to other endpoints get a 403.

## Troubleshoot Authorization Errors

Use this table to diagnose common authorization failures.

| Symptom                                       | Likely Cause                                                                                                                                                    |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 401 Unauthorized immediately after onboarding | The `roles` claim is missing or isn't exactly `voiceagent`. Salesforce routed the request to the call center or Service Cloud Voice key store and found no key. |
| 401 after pasting a new certificate           | The cache still holds the old certificate. Wait a few minutes, or retry.                                                                                        |
| 401 on tokens that verify locally             | The `sub` claim doesn't match the channel's name, or `iss` isn't your 18-character org ID.                                                                      |
| 403 Forbidden on a specific endpoint          | The endpoint isn't opted into the Agentforce Voice role. Confirm with your Salesforce contact that the endpoint accepts `ROLE_AFV_PARTNER`.                     |
| Invalid certificate on save                   | The pasted text isn't a valid X.509 certificate.                                                                                                                |
