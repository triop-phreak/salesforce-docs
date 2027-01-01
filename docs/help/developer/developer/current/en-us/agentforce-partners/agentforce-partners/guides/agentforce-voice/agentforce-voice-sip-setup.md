---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8b0cd8485ad9735721c31b131161aab4afc314321385ba12e0dfbc6f206bab7
title: Support Agentforce Voice with SIP
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-partners/agentforce-partners/guides/agentforce-voice/agentforce-voice-sip-setup.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-partner/guide/agentforce-voice-sip-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c821e32bea79d2f5663d16e2f7ce4bc93bbb6229fa9b2683b3b2e598ab212ca4
products:
  - Agentforce
---
# Support Agentforce Voice with SIP

When transmitting voice calls to Agentforce agents, customers can select from multiple types of communication protocols: Public Switched Telephone Network (PSTN), Session Initiation Protocol (SIP), or Dynamic Voice Routing. To fully support customers who want to implement and use Agentforce Voice with SIP protocol, you must become a verified Agentforce Voice with SIP partner.

If you’re a verified Agentforce Voice with SIP partner, to get started, your customers can start setting up Agentforce Voice with SIP by referring to the [Create a Voice-Enabled Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_voice.htm) Help page.

If you’re not an Agentforce Voice with SIP partner, perform the steps in this document to obtain verification.

## Becoming a Verified Agentforce Voice with SIP Partner

The flowchart represents a high-level flow of the Agentforce Voice with SIP setup process for the Contact Center as a Service (CCaaS) partner. The process starts when you contact your Salesforce team with a request to support Agentforce Voice with SIP and ends when the Salesforce team endorses you as a verified Agentforce Voice with SIP partner.

![Flowchart representing the steps that CCaaS partners perform to become Agentforce Voice with SIP partners.](https://developer.salesforce.com/media/agentforce-voice/agentforce-voice-partner-flow2.png '{"class": "image-lg"}')

### Step 1: Perform Initial Assessment

Review and complete the SIP support and header requirements before you begin the Agentforce Voice with SIP partner-verification process.

#### SIP Support Requirements

To ensure a successful SIP integration, verify that you meet the support requirements.

Understand the connectivity standards required to establish a SIP trunk.

- SIP over TLS (mTLS isn’t supported)
- Media over SRTP
- Static signaling and media IP addresses
- Codecs Supported: G.711 PCMU and PCMA
- SIP INVITE header fields

Perform the verification steps to ensure your environment is prepared.

- Verify that real-time communication systems are set up to support the SIP standard.
- Verify that user-to-user information (UUI) headers with Hex encoding are supported.
- Verify that you have the full public address range by regions for allowlisting.

Provide your partner name and the customer's data center location.

- Partner name, such as Genesys
- Customer data center location, such as London

#### UUI and SIP Standard Header Fields and Values

Gather the values for the UUI and SIP header fields.

To transfer an incoming call to an Agentforce agent using SIP, Salesforce uses UUI headers to pass call context and authentication data over SIP trunks. The UUI header carries key parameters that Salesforce uses to route the call. Alternatively, if custom SIP headers are enabled, Salesforce can use X-headers for those key parameters instead.

During this setup process, you’ll use the header fields to perform basic SIP connectivity and end-to-end verification tests.

For a list of UUI and SIP header fields, refer to [Configure Inbound Call Transfers When Using SIP](https://help.salesforce.com/s/articleView?id=ai.telephony_configure_inbound_call_transfers_sip.htm).

#### Custom SIP Headers and SIP REFER

Determine whether you plan to support X-headers in SIP invite requests and the SIP REFER protocol. Custom headers are used to send contextual data such as customer intent, language preference, or authentication information to an Agentforce agent. They are also used to support SIP REFER to handle disconnects, if this is a requirement for your customers.

For more information, refer to [Include Custom SIP Headers and REFER Support](https://help.salesforce.com/s/articleView?id=ai.agent_sip_headers.htm). For a list of alternative X-headers to pass key parameters instead of using the UUI header, refer to [Configure Inbound Call Transfers When Using SIP](https://help.salesforce.com/s/articleView?id=ai.telephony_configure_inbound_call_transfers_sip.htm).

### Step 2: Gather SIP Configuration Details

To collect the information that Salesforce requires to start the SIP integration process, complete the SIP Signaling Configuration Form.

1. Make a copy of the [SIP Signaling Configuration Form](https://developer.salesforce.com/docs/ai/agentforce-partner/guide/agentforce-voice-sip-signaling-config.html) and complete it.

2. Send the completed document to your Salesforce team, who then submits a request to the development team to integrate you as an Agentforce Voice with SIP partner.

3. Wait for your Salesforce team to confirm that the integration has completed so that you can move on to the next step.

### Step 3: Perform Basic SIP Connectivity and End-To-End Verification Tests

After your Salesforce team confirms that the integration has completed, perform basic SIP connectivity and end-to-end verification tests.

#### Connectivity Test

1. Use the UUI header (in Hex code) to initiate a test call to the Salesforce Session Border Controller (SBC).

   ```json
{"orgId":"echo-test-org","scrt2Domain":"afv-wss-echo:7442"}
```

2. To confirm that connectivity is successful, after you initiate the call, listen for the ECHO.

3. To verify that signaling works as expected, perform basic call tests and verify the SIP traces at both ends.

   The sample SIP INVITE message is used to initiate a user-to-user call.

   ```json
INVITE sip:+11060321122@10.10.1.148:5060;user=phone SIP/2.0
   Via: SIP/2.0/UDP 10.41.152.80:5060;branch=z9hG4bK10Bf15a9a98700aeb9c
   From: <sip:+919247XX8773@afv.thb-perf06.unified-engagement1.perf2-uswest2.aws.sfdc.is>;tag=gK103154c4
   To: <sip:+11060321122@afv.thb-perf06.unified-engagement1.perf2-uswest2.aws.sfdc.is>;transport=TLS
   Call-ID: 608213684_125667659@10.41.152.80
   CSeq: 850640 INVITE
   Max-Forwards: 68
   Allow: INVITE, ACK, CANCEL, BYE, REGISTER, REFER, INFO, SUBSCRIBE, NOTIFY, PRACK, UPDATE, OPTIONS, MESSAGE, PUBLISH
   Contact: <sip:+919247XX8773@10.41.152.80:5060>
   User-to-User: 7B226F72674964223A226563686F2D746573742D6F7267222C227363727432446F6D61696E223A226166762D7773732D6563686F3A37343432227D;encoding=hex
   User-Agent: VineProx-v2.3
   Supported: timer, 100rel, precondition, replaces
   Session-Expires: 1800
   Min-SE: 90
   Content-Length:   235
   Content-Disposition: session; handling=required
   Content-Type: application/sdp

   , msgLen = 1504.
   324 12092025 042639.296880:1.01.00.22619.Info    .SIPCM: SipFeSocketSendMsg - msg = v=0
   o=Sonus_UAC 520733 642062 IN IP4 10.22.88.80
   s=SIP Media Capabilities
   c=IN IP4 10.22.88.80
   t=0 0
   m=audio 1072 RTP/AVP 0 101
   a=rtpmap:0 PCMU/8000
   a=rtpmap:101 telephone-event/8000
   a=fmtp:101 0-15
   a=sendrecv
   a=maxptime:20
   , msgLen = 224.
```

4. Repeat the steps for each mapped region that you support.

#### End-To-End Testing

1. Configure a Salesforce org with partner telephony fully set up.
2. Set up Agentforce Voice with SIP. For the steps, see the [Create a Voice-Enabled Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_voice.htm) Help page and then the [Connect a Service Agent to Partner Telephony](https://help.salesforce.com/s/articleView?id=ai.agent_connect_telephony_parent.htm) Help page.
3. Perform an inbound call that enters your partner telephony system.
4. Transfer the call to Salesforce via SIP.
5. After the call connects to the Agentforce Voice agent, escalate the call to a service rep.
6. Return the call back to your partner telephony system and route the call to the service rep inside Salesforce via Salesforce Voice. Verify that the Agentforce Voice Call record is linked to the Voice Call routed to the service rep.

### Step 4: Final Review with Salesforce

Schedule a call with Salesforce to review your end-to-end setup. To facilitate this review, share documentation of your setup, such as a recording. The documentation should explain:

- Your telephony provider configuration for Agentforce Voice with SIP
- The flow used to transfer the call to an agent and escalate the call to a rep
- How you link related calls to pass call context

### Step 5: Publish Supported Agentforce Voice Regions

After you’ve thoroughly tested the connection, wait for Salesforce to notify you that you’re endorsed as a supported Agentforce Voice with SIP partner.

Congratulations. As a verified Agentforce Voice with SIP partner, you can work with your customers to implement Agentforce Voice with SIP in their orgs. Your customers can refer to the [Create a Voice-Enabled Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_voice.htm) Help page to get started with Agentforce Voice.

## See Also

- [SIP Partner Regional Availability Chart](https://developer.salesforce.com/docs/ai/agentforce-partner/guide/agentforce-voice-sip-partner-regional-availability.md)
- [SIP Signaling Configuration Form](https://developer.salesforce.com/docs/ai/agentforce-partner/guide/agentforce-voice-sip-signaling-config.md)
- [TLS Certificate Management Requirements](https://developer.salesforce.com/docs/ai/agentforce-partner/guide/agentforce-voice-tls-certificate-management.md)
- _Salesforce Help:_ [Create a Voice-Enabled Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_voice.htm)
- _Salesforce Help:_ [Configure Telephony Vendor Settings When Using SIP](https://help.salesforce.com/s/articleView?id=ai.telephony_vendor_settings_sip.htm)
