---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07d62c43b21d3b3a49c34cf5d6ba256d2e47b228837eda0d1406c2b6e620422a
title: Prepare for a Salesforce Advanced Cross-Region Continuity Region Switch
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/hf_acrc_region_switch.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.hf_acrc_region_switch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c40288802d03a3a6df6f6433b2af9b8badd72187fff28fc352fcba7431209651
description: Prepare your ACRC-enabled org for a region switch to the recovery region, and learn what to do after a region switch occurs.
products:
  - Cross Cloud
release: "264"
---
# Prepare for a Salesforce Advanced Cross-Region Continuity Region Switch

Prepare your ACRC-enabled org for a region switch to the recovery region, and learn what to do after a region switch occurs.

Salesforce Advanced Cross-Region Continuity (ACRC) is a premium Hyperforce offering designed for specific internal and external compliance needs. It builds on Hyperforce's inherent resilience, adding a layer of protection against extraordinary regional catastrophes.

ACRC keeps a continuously replicated copy of the Salesforce Core org data in a region that is geographically remote from the primary Hyperforce region. If a disaster occurs, this secondary region can be activated to run the business and later serve as the source for data replication back to the primary region. Some services are not yet supported by ACRC. For questions about any specific service, contact your account team.

Learn more about ACRC in [Salesforce Advanced Cross-Region Continuity - General Information and FAQ](https://help.salesforce.com/s/articleView?id=xcloud.hf_acrc_general_info_faq.htm&release=264.0.0&type=5 "Learn what Salesforce Advanced Cross-Region Continuity (ACRC) is, how it protects your org from regional disasters, and where it's available.").

To ensure a smooth recovery in the secondary region, customers must prepare their ACRC-enabled orgs for a possible region switch, and take specific actions after region switch occurs.

ACRC isn't yet available on Hyperforce on GCP. Salesforce plans to add this product, subject to our [Safe Harbor](https://investor.salesforce.com/financials/safe-harbor/default.aspx) disclosures.

**NOTE:** _This document is for informational purposes only, and is not part of any legal or otherwise binding agreement. The policies and practices described in this document are subject to change at Salesforce's sole discretion._

## Prepare for an ACRC Region Switch

Take these steps to prepare your org for a smooth region switch to the recovery region.

- **Allow IPs for the recovery region:** If you practice IP allowlisting and constrain your allowlists to certain countries, make sure to allow the IPs in the recovery location. Salesforce recommends [modern alternatives to IP allowlisting](https://help.salesforce.com/s/articleView?id=xcloud.hf_ip_allowlisting_alternatives.htm&release=264.0.0&type=5 "Hyperforce runs on public cloud infrastructure, so IP addresses change often. Mutual TLS, Private Connect, and domain allowlisting stay valid when those addresses change."), but if you must use allowlists, Salesforce advises you to allow the complete range of Salesforce IPs. Read more in these resources:
    - [Hyperforce IP Ranges to Allow](https://help.salesforce.com/s/articleView?id=xcloud.hf_ip_ranges_to_allow.htm&release=264.0.0&type=5 "Download the published Hyperforce IP ranges, allow the full set for your provider, and watch for updates. Salesforce publishes new ranges at least 30 days before they carry traffic.")
    - [Salesforce Core Services - IP Addresses and Domains to Allow](https://help.salesforce.com/s/articleView?id=000384438&type=1&language=en_US)
    - [Email IPs and Authentication for Hyperforce](https://help.salesforce.com/s/articleView?id=xcloud.hf_email_ips_authentication.htm&release=264.0.0&type=5 "Prefer TLS, SPF, DKIM, and DMARC over an email IP allowlist. Salesforce sends mail from a growing set of addresses; blocking any of them can stop delivery to your users.")
- **Remove hard-coded references:** Even though your instance name remains the same after the region switch, hard-coded references are a common failure point when orgs move. Salesforce recommends that you replace hard-coded instance references with relative references. Read more in [Updating Hard-Coded References](https://help.salesforce.com/s/articleView?id=000387070&type=1&language=en_US).
- **Set DNS Timeout to 5 minutes:** If you have custom DNS timeouts, make sure that they are no more than 5 minutes. A short DNS timeout ensures that your DNS cache will refresh quickly after the region switch. Read more in [DNS Timeout Value](https://help.salesforce.com/s/articleView?id=000382920&type=1&language=en_US).
- **Manage locally cached certificates:** If you locally cache certificates, join the [Certificate Changes](https://success.salesforce.com/_ui/core/chatter/groups/GroupProfilePage?g=0F9300000001oAF) group in the Trailblazer Community to get the latest certificates.
- **Pre-configure AWS Direct Connect (DX) for the recovery region:** If you use AWS DX for direct connectivity from your corporate network to Hyperforce, complete these steps.
    - Establish dual DX connections to the primary and recovery regions to ensure immediate connectivity after a region switch.
    - Configure DX for Edge IP Ranges: If you use [Regional Edge](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_domains_regional_edge_label.htm&release=260&type=5&language=en_US), allow the ranges for both the primary and recovery regions. Otherwise, allow Edge IP ranges for all regions.
    - Read more in [Set Up AWS Direct Connect (DX) for Hyperforce](https://help.salesforce.com/s/articleView?id=xcloud.hf_aws_direct_connect.htm&release=264.0.0&type=5 "Set up AWS Direct Connect (DX) to create a private network connection between your corporate network and Hyperforce on AWS.").

## React After an ACRC Region Switch

- **Refresh integrations:** If you have integration problems after the region switch, refresh your integrations.
- **Refresh your DNS cache:** If you see a “Maintenance in Progress” alert on your login page after the region switch, refresh your DNS cache.
- **Re-enable Einstein Bots:** If you have Einstein Bots enabled on your org, trigger a new org authentication to Einstein AI by disabling and re-enabling Einstein Bots under Setup.
- **Restart automations:** Review and restart any automations that were in-progress or scheduled to occur during the region switch.
- **Reconfigure Private Connect:** If you use [Salesforce Private Connect](https://help.salesforce.com/s/articleView?id=xcloud.private_connect_overview.htm&type=5&language=en_US) for secure outbound or inbound traffic, you must manually reestablish your connections after relocating your connected apps to the recovery region. This setup requires an additional license for the secondary region. After the org is available in the recovery region:
    - Log in to your Salesforce org.
    - Delete the existing connection for the primary, impacted region.
    - Establish a new connection for the secondary, recovery region.

## Frequently Asked Questions

 
| Common Questions | Answers |
| --- | --- |
| How does Salesforce notify customers about an ACRC region switch? | After an incident occurs, Salesforce shares relevant information on [Trust](http://trust.salesforce.com). |
| How long is the ACRC region switch downtime window? | Twelve hours. |
| Can I access my org during the region switch? | No, your org is unavailable during the region switch. |
| Does my instance name change after the region switch? | No, your instance name in the recovery region is the same as your instance name in the primary region. |
| What happens to sandboxes during a region switch? | ACRC doesn’t cover sandboxes. After activation in the remote location, you can create new sandboxes from the production org. New sandboxes are created in the recovery region. If sandbox creation is in-progress when the region switch begins, restart the operation after the production org arrives in the recovery region. |
| What happens to in-process transactions during and after the region switch? | In-process transactions such as inbound API requests and Web-to-Lead submissions are interrupted. Restart those operations after the org becomes available in the recovery region. |
| What happens to scheduled operations during and after the region switch? | We recommend that you review scheduled jobs, batch processes, and automations, and restart them if necessary. Jobs that were scheduled to run during the downtime period aren’t guaranteed to resume automatically. |
| What happens to event logs and audit trails after a region switch? | Audit trails are available on the recovery instance. Event logs that were committed to Fileforce (Salesforce's internal file storage system) before the region switch are available on the recovery instance. However, these logs are committed on a nightly basis. Any logs that weren’t yet committed to Fileforce don’t exist on the recovery instance. |
| What happens to messaging channels after a region switch? | ACRC doesn’t yet support Service Cloud Real-Time products such as Live Agent, Omni-Channel, and LiveMessage. Salesforce plans to add support for these products in the future. |
| If I migrate my own applications to the recovery region during a region switch, what happens to my Salesforce Private Connect connections? | Private Connect connections are region-specific and don’t automatically transition to the recovery region. If you migrate your applications to the recovery region, you must manually log in to the recovery org, delete the legacy connection, and establish a new connection. To make sure you can provision the new connection immediately, Salesforce recommends acquiring an additional Private Connect license in advance. After the primary region is back online, reestablish the connections in the primary org. |
| Where can I get help? | Contact Customer Support by logging a support case via Salesforce Help. |

## Additional Resources

ACRC region switches are similar to other operations that relocate orgs to new infrastructure. While the operations aren’t identical, you can find useful guidance in the documentation for Hyperforce fleet management, first-party instance refreshes and consolidations, and first-party site switches.

[What to Expect During Hyperforce Fleet Management](https://help.salesforce.com/s/articleView?id=xcloud.hf_fleet_management.htm&release=264.0.0&type=5 "Learn what happens when Salesforce migrates your org from one Hyperforce instance to another during Hyperforce fleet management, and how to prepare.")

**Knowledge Article:** [Instance Refreshes and Consolidations](https://help.salesforce.com/s/articleView?id=000387056&type=1&language=en_US)

**Knowledge Article:** [Site Switching Overview and FAQ](https://help.salesforce.com/s/articleView?id=000387541&type=1&language=en_US)

DX Customers:

[Set Up AWS Direct Connect (DX) for Hyperforce](https://help.salesforce.com/s/articleView?id=xcloud.hf_aws_direct_connect.htm&release=264.0.0&type=5 "Set up AWS Direct Connect (DX) to create a private network connection between your corporate network and Hyperforce on AWS.")