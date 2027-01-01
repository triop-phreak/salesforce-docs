---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b0f802438889774c9e649d66135eb0dd76aba0254527fe41ce5fb0d67c496a9
title: Prepare Your Network for Salesforce Voice
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_prepare_network.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_prepare_network.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a57335b0d9df725eca4d7ecaf8ccba9af41a474ce12663750e58aea8c71481ee
description: To minimize connectivity problems, prepare your network and rep machines for Salesforce Voice with Telephony Providers (formerly Service Cloud Voice).
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Prepare Your Network for Salesforce Voice

To minimize connectivity problems, prepare your network and rep machines for Salesforce Voice with Telephony Providers (formerly Service Cloud Voice).

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

![Thank you](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Thank you Special thanks to [TRAILBLAZER MICHAEL CHIANG](https://trailblazer.me/id/mchiang1) for contributing the initial draft of this content.

Connectivity refers to all rep machines’ access to Salesforce Voice and the internet. Connectivity issues can:

- Prevent reps from receiving calls on the network.
- Prevent the synchronization between your telephony provider and Salesforce, such as synchronizing queues and rep statuses.
- Block ports. Think of ports as a virtual highway to transfer data. If the port is blocked, the highway is closed.
- Decrease call quality because of increased latency. Latency refers to the time it takes for data—in this case, call data—to transfer from one endpoint to another.

- **[Plan System Network Needs for Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_prepare_network.htm&release=264.0.0&type=5)**  
    To set up Salesforce Voice, your network requires access to multiple subsystems.
- **[Set Up Your Network for Salesforce Voice and Your Telephony Provider](https://help.salesforce.com/s/articleView?id=service.voice_prepare_network.htm&release=264.0.0&type=5)**  
    Work with your IT team to properly set up your network and allow specific URLs across these key areas: virtual private network (VPN), company network, company firewall, company antivirus programs, and personal firewall for at-home local machines (for employees who work from home).
- **[Verify Service Rep Connectivity on Their Local Computers](https://help.salesforce.com/s/articleView?id=service.voice_prepare_network.htm&release=264.0.0&type=5)**  
    After the network is configured correctly, test the reps' machines' connectivity to verify that they’re ready and available to take voice calls using Salesforce Voice.
- **[Troubleshoot Network Issues for Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_prepare_network.htm&release=264.0.0&type=5)**  
    Access troubleshooting information to help you address any network issues for your setup.

## Plan System Network Needs for Salesforce Voice

To set up Salesforce Voice, your network requires access to multiple subsystems.

For Salesforce Core and Service Cloud Real Time, your network should handle HTTPS traffic, which allows Salesforce Core and Service Cloud Real Time access from your company’s VPN. Your Contact Center as a Service (CCaaS) or telephony provider also manages separate infrastructure for their services. Plan your network to handle HTTP and UDP traffic for communication with those services. For more information about these subsystems in the Salesforce Voice architecture, see [Salesforce Voice Key Concepts](https://help.salesforce.com/s/articleView?id=service.voice_key_concepts.htm&release=264.0.0&type=5 "When you’re using Salesforce Voice with Telephony Providers (formerly Service Cloud Voice), it’s helpful to understand the terms we use to talk about telephony.").

## Set Up Your Network for Salesforce Voice and Your Telephony Provider

Work with your IT team to properly set up your network and allow specific URLs across these key areas: virtual private network (VPN), company network, company firewall, company antivirus programs, and personal firewall for at-home local machines (for employees who work from home).

1. Find the name of your Salesforce instance by following recommendations in this Knowledge Article: [View Instance Information for Your Salesforce Organization](https://help.salesforce.com/s/articleView?id=000384755&type=1&language=en_US).
2. To determine your Salesforce instance type and location, see [Where is My Salesforce Instance Located](https://help.salesforce.com/s/articleView?id=000396845&type=1&language=en_US).
3. To provide access to Salesforce system components, set up an IP allowlist or follow an alternative recommended method to allow IP addresses depending on your instance type.
    - To allow IP ranges for Hyperforce Salesforce instances, follow recommendations in this Knowledge Article: [Preferred Alternatives to IP Allowlisting on Hyperforce](https://help.salesforce.com/s/articleView?id=000394078&type=1&language=en_US). The Salesforce Real Time microservice is always hosted on Hyperforce, so make sure to allow the necessary IP ranges or implement any other alternative methods.
    - To permit accesss to Salesforce Core and Service Cloud Real Time for first party Salesforce instances (not Hyperforce), follow the steps in this Knowledge Article: [Salesforce Core Services - IP Addresses and Domains to Allow](https://help.salesforce.com/s/articleView?id=000384438&type=1&language=en_US).
4. Make sure that the SCRT2 domain (\*.salesforce-scrt.com) is an allowed domain within your domain. See [Allow the Required Domains](https://help.salesforce.com/s/articleView?id=xcloud.setup_domains.htm&language=en_US).
5. Make sure that all [session security settings](https://help.salesforce.com/s/articleView?id=xcloud.admin_sessions.htm&language=en_US) are applicable and compatible with Salesforce Voice, and check that any third party domains from Amazon Connect or your partner telephony network are correctly allowed.
    1. Make sure that the clickjack protection setting is disabled. See [Configure Clickjack Protection](https://help.salesforce.com/s/articleView?id=xcloud.security_clickjack_protection_configure.htm&language=en_US) for more information.
    2. Make sure that the browser feature permissions setting provides microphone and speaker access. See [Control Access to Browser Features](https://help.salesforce.com/s/articleView?id=xcloud.security_browser_features.htm&language=en_US) for more information.
    3. For Salesforce Voice with Amazon Connect or Salesforce Voice with Partner Telephony from Amazon Connect, add `https://*.amazon.com` and `https://*.amazonaws.com` as Trusted URLs. For each trusted URL, select the **frame-src (iframe content)** and **media-src (audio and video)** CSP Directives. See [Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&language=en_US) for more information.
6. If you’re using Salesforce Voice with Amazon Connect or Salesforce Voice with Partner Telephony from Amazon Connect, gather information about your Amazon Connect instance.
    
    - {region}: The exact name of the AWS region where the Amazon Connect instance for Salesforce Voice is located. For example, US West instance = us-west-2.
    - {myInstanceName}: The Amazon Connect instance alias that can be found in the AWS Console.
    - {Amazon S3 bucket name}: The Salesforce Voice S3 bucket found in the AWS Console. Typically, this bucket is in the main folder.
7. Set up your telephony provider network settings.
    - If you’re using Salesforce Voice with Amazon Connect or Salesforce Voice with Partner Telephony from Amazon Connect, follow the guidance in the Amazon Connect Administrator Guide to [set up your network](https://docs.aws.amazon.com/connect/latest/adminguide/ccp-networking.html). This network setup enables the rep desktop within your VPN to allow HTTPS traffic as well as UDP traffic for real-time communications.
    - If you’re using Salesforce Voice with Partner Telephony, refer to the network guidance from the partner telephony provider. This network setup should allow both HTTPS and UDP traffic from a rep’s browser within the company’s VPN to the partner telephony network.
8. If you are using any virtual applications or virtual desktop interfaces (VDI), make sure all virtual applications or VDI are set up correctly to allow network traffic for both Salesforce and your telephony provider’s network.

## Verify Service Rep Connectivity on Their Local Computers

After the network is configured correctly, test the reps' machines' connectivity to verify that they’re ready and available to take voice calls using Salesforce Voice.

To enable network testing tools in individual reps’ desktops with Amazon Connect as the telephony partner, [set up the Connection Status utility](https://help.salesforce.com/s/articleView?id=service.voice_pt_setup_status_utility.htm&release=264.0.0&type=5 "To help reps check whether their workspace is ready for Salesforce Voice with Telephony Providers (formerly Service Cloud Voice), add the Connection Status utility to console apps or Voice extensions. Add the optional Provider Status section so reps can monitor their telephony or CCaaS provider status and manually sync it for rare status mismatch issues.") for your reps and share guidance on how they can [check their voice status](https://help.salesforce.com/s/articleView?id=service.voice_agents_check_status.htm&release=264.0.0&type=5 "Run quick tests to see whether your workspace is set up and ready for Service Cloud Voice. During work, your status in your telephony provider shows up in the Connection Status utility alongside your Omni-Channel status in the Omni-Channel utility. To address rare inconsistencies between Omni-Channel and your telephony provider, manually sync your Omni-Channel status to your telephony provider."). Make sure that both the Amazon Connect connection check and the browser requirements check are accurate.

If your network connection to Amazon Connect has a significant delay, either contact Salesforce Support (for Salesforce Voice with Amazon Connect) or file an AWS support request (for Salesforce Voice with Partner Telephony from Amazon Connect) to improve the network latency. We recommend that the latency is less than 250 ms.

## Troubleshoot Network Issues for Salesforce Voice

Access troubleshooting information to help you address any network issues for your setup.

For guidance on network troubleshooting, see [How Do I Troubleshoot Network Issues for Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_troubleshooting_tips.htm&release=264.0.0&type=5 "To learn how to fix common issues in Salesforce Voice with Telephony Providers (formerly Service Cloud Voice), review these troubleshooting tips.").