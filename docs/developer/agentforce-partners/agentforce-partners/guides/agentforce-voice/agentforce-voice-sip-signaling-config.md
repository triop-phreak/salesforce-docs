---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e8650ab8950c6e6d912b5ff85f5e360521d4d9a614c753378dee6a0c5ff9532
title: Agentforce Voice with SIP Signaling Configuration Form
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-partners/agentforce-partners/guides/agentforce-voice/agentforce-voice-sip-signaling-config.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-partner/guide/agentforce-voice-sip-signaling-config.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ea05fd2436bc1814552ceff5fbce1cb7b2d903a6f9f479555580216723bd219
products:
  - Agentforce
---
# Agentforce Voice with SIP Signaling Configuration Form

This document lists the Session Initiation Protocol (SIP) configuration parameters essential for managing real-time communication. Proper configuration ensures reliable call setup, teardown, and feature negotiation across various geographical regions.

## Before You Begin

Use this form to collect the information Salesforce needs to start the SIP integration process. Complete this form as part of the Agentforce Voice with SIP onboarding process for CCaaS partners. Refer to the [Support Agentforce Voice with SIP](https://developer.salesforce.com/docs/ai/agentforce-partner/guide/agentforce-voice-sip-setup.html) page for details.

**Copy and paste the following content into a separate document, fill in all configuration details, and then send the completed document to your Salesforce team.**

## SIP Trunk

Complete the following SIP trunk details. Note: The first line represents an example of the information to provide.

| Partner CCaaS Region | Partner IPv4 Subnet for Signaling | Ports  | Partner CCaaS Provider Name |
| :------------------- | :-------------------------------- | :----- | :-------------------------- |
| _US-WEST-2_          | _x.x.x.x_                         | _5061_ | _Genesys_                   |
|                      |                                   |        |                             |
|                      |                                   |        |                             |

**Descriptions:**

- **Partner CCaaS Region:** The geographical location of the SIP signaling server. Selecting the closest region to your user base minimizes latency and improves call quality.
- **Partner IPv4 Subnet for Signaling:** The IP address range allocated for SIP signaling traffic within a given region. This address range is critical for network routing and firewall configurations.
- **Ports:** The specific network ports used for SIP signaling. **TCP/TLS port 5061 (for encrypted SIP).**

## Media Traffic

This section details the configuration parameters for media traffic, which encompasses the actual audio and video streams exchanged during a communication session. Optimized media configuration is paramount for high-quality, real-time communication.

Complete the following chart only if signaling and media IP are different.

| Partner CCaaS Region | Partner IPv4 Subnet for Media | Ports |
| :------------------- | :---------------------------- | :---- |
| &nbsp;               |                               |       |
| &nbsp;               |                               |       |
| &nbsp;               |                               |       |

**Descriptions:**

- **Partner CCaaS Region:** The geographical location of the media server. Proximity to end users is crucial for minimizing media latency and ensuring a smooth user experience.
- **Partner IPv4 Subnet for Media:** The IP address range dedicated to media traffic. This distinct subnet allows for separate network policies, QoS (Quality of Service) configurations, and security measures for media streams.
- **Ports:** The network ports used for media traffic. Real-time Transport Protocol (RTP) typically uses a range of UDP ports (e.g., 1024 \- 65534) for audio and video streams. Secure RTP (SRTP) uses the same port range but with encryption.

## Certificates

Provide your partner certificate details. Salesforce installs these certificates on Edge devices to ensure a secure, trusted connection between the CCaaS partner and the SFDC SBC. To learn about certifcate update communication requirements between partners and our Operations team, see [TLS Certificate Management Requirements](https://developer.salesforce.com/docs/ai/agentforce-partner/guide/agentforce-voice-tls-certificate-management.md).

| Transport Protocol   | TLS       |
| :------------------- | :-------- |
| **Codec Supported**  | G711U     |
| **CA Certificate**   |           |
| **SRTP Requirement** | Mandatory |

## Regional Connectivity

This section provides general recommendations for connecting various countries to specific regional infrastructure for optimal performance and reliability.

| Countries                                                                                                                                              | Region Recommendation and Region Info |
| :----------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------ |
| UK                                                                                                                                                     | London                                |
| Germany, France, Italy, Switzerland, Sweden, Finland, Denmark, Spain, Belgium, Greece, Poland, Portugal, Hungary, Luxembourg, Norway, Turkey, Croatia. | Frankfurt                             |
| India                                                                                                                                                  | Mumbai                                |
| Canada                                                                                                                                                 | Canada                                |
| USA                                                                                                                                                    | US East or US West                    |
| Japan                                                                                                                                                  | Tokyo, Japan                          |
| Australia                                                                                                                                              | Sydney                                |
| Brazil                                                                                                                                                 | Sao Paulo                             |
| Singapore                                                                                                                                              | Singapore                             |

**Descriptions:**

- **Countries:** The countries or geographical areas for which the recommendation applies.
- **Region Recommendation:** The most suitable region to establish connectivity for users within the specified countries. This recommendation considers factors such as network latency, data sovereignty, regulatory requirements, and the location of the primary user base. Adhering to these recommendations helps ensure a robust and efficient communication infrastructure.

**note:** For the latest list of Agentforce Voice with SIP partners and regions, refer to the [SIP Partner Regional Availability Chart](https://developer.salesforce.com/docs/ai/agentforce-partner/guide/agentforce-voice-sip-partner-regional-availability.html) page.

## See Also

- [Support Agentforce Voice with SIP](https://developer.salesforce.com/docs/ai/agentforce-partner/guide/agentforce-voice-sip-setup.html)
- [SIP Partner Regional Availability Chart](https://developer.salesforce.com/docs/ai/agentforce-partner/guide/agentforce-voice-sip-partner-regional-availability.html)
