---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e4d5ecc209f37bf1a4724c1db8cc0aa852d72f7d7fa3e458424167e6b4d8c74
title: Disaster Recovery in Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_disaster_recovery.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_disaster_recovery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87010967b9c11d94a14a1d03a149ed14f86072eb9b08948a8a92f60eeb505cee
description: The Contact Center native telephony voice uses in-region high availability and cross-region disaster recovery to keep calling available. Learn what to expect during a disruption.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Disaster Recovery in Contact Center

The Contact Center native telephony voice uses in-region high availability and cross-region disaster recovery to keep calling available. Learn what to expect during a disruption.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Native telephony voice recovery covers voice infrastructure for both Salesforce-provided telephony and Bring Your Own Carrier. It doesn't define recovery objectives for your Salesforce org, CRM data, or other Salesforce services. For the broader recovery objectives and the conditions that apply to them, see the Reliability, Backup, Business Continuity, and Disaster Recovery section of the [Hyperforce Security, Privacy, and Architecture (SPARC) documentation](https://compliance.salesforce.com/en/documents/a00Kd00000z7F9pIAE).

## Supported Regions and Calling Channels

Voice disaster recovery covers the supported Contact Center native telephony voice infrastructure for both Salesforce-provided telephony and Bring Your Own Carrier. These VPOPs support recovery for public switched telephone network (PSTN) and WhatsApp voice calls. WhatsApp voice coverage doesn't include recovery coverage for WhatsApp messaging.

  
| Geography | VPOP Coverage | Recovery Location |
| --- | --- | --- |
| United States | US East and US West | Between US East and US West |
| Europe | London and Frankfurt | Between London and Frankfurt |

Recovery between London and Frankfurt crosses country boundaries.

## High Availability Within a Region

The voice service layer runs across three Availability Zones within a region. Each zone is a separate infrastructure location. Because service instances are distributed across zones, the service can keep operating when an instance or a zone becomes unavailable.

For supported component failures, health checks automatically redirect call traffic to healthy instances within the region. Recovery is fast because it doesn't wait for a cross-region disaster recovery event. Recovery time depends on the affected component and the failure scenario.

- Service instance failure: Healthy instances continue to serve call traffic while the affected instance recovers.
- Availability zone failure: Services deployed across zones use healthy instances in the remaining zones, subject to each component's coverage.

Coverage differs by component. Some voice edge deployments use redundant components within a single Availability Zone. When in-region redundancy can't restore service, regional disaster recovery provides a separate recovery path. Calls that use affected infrastructure can disconnect.

## Disaster Recovery Across Regions

If a disruption makes a voice point of presence (VPOP) unavailable, Salesforce operations can start recovery and redirect voice traffic to a supported VPOP in another region. After voice service recovers, new calls use the recovery VPOP when the other services required to complete those calls are available.

Regional recovery doesn't migrate an active call's session or media state. Calls connected through the affected infrastructure are disconnected. Voice recovery also doesn't restore an unavailable Salesforce org, rep desktop, or routing service.

## Recovery Time Objective for Voice

The recovery time objective (RTO) for voice recovery is 1 hour. This voice-specific objective doesn't change the recovery objectives for other Salesforce services described in the [Hyperforce SPARC documentation](https://compliance.salesforce.com/en/documents/a00Kd00000z7F9pIAE).

The 1-hour objective applies to supported regional voice recovery. Routine recovery from a service instance failure within a region uses the high-availability mechanisms (health checks and redundant instances across Availability zones). An RTO is a recovery target. It isn't a guarantee that every incident lasts 1 hour or less.

The voice RTO doesn't define recovery or data-loss objectives for recordings, transcripts, call records, or CRM data.

## What Happens to Calls

- Existing calls: Calls that use the affected infrastructure are disconnected. They aren't transferred to the recovery VPOP.
- Calls attempted during the disruption: Calls can fail to connect. Callers can try again after recovery.
- Subsequent calls: After voice recovery, calls can route through the recovery VPOP, subject to the availability of the required application and routing services.

## Returning Traffic to the Primary Region (Failback)

After normal service is restored in the primary region, Salesforce operations validates the health of the primary region and starts failback. Traffic returns gradually to the primary region, with health checks at each stage before Salesforce shifts more traffic. Monitor [Salesforce Trust Status](https://status.salesforce.com/) for updates, and test calling after Salesforce reports that failback is complete.

## What to Do During an Incident

- Check [Salesforce Trust Status](https://status.salesforce.com) for incident updates, and follow the guidance for your service.
- Let your reps and supervisors know that affected calls can disconnect and that callers might sometimes need to call again.
- After Salesforce reports recovery or failback, test inbound and outbound calling, two-way audio, and transfers.
- If issues continue, contact Salesforce Support. Include the affected channel, the approximate time of the failure, and relevant call details.

#### See Also

- [Network Requirements](https://help.salesforce.com/s/articleView?id=service.afcc_sv_network_reqs.htm&type=5&language=en_US)