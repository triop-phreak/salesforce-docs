---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15d1088abf8e4798119ee92c734e2bdaf0da3470ada738a554fd008d87001162
title: Disaster Recovery for Salesforce Voice
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_disaster_recovery.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_disaster_recovery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac3d49d6960e0c3410de3e9ee1db06e45b8b14a97e1c3154da6df6ca888d7cd8
description: During a Salesforce Voice with Telephony Providers (formerly Service Cloud Voice) outage or planned maintenance, use this disaster recovery plan to keep your business up and running. This plan provides a unique recovery strategy depending on the Salesforce Voice subsystem that becomes unavailable.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Disaster Recovery for Salesforce Voice

During a Salesforce Voice with Telephony Providers (formerly Service Cloud Voice) outage or planned maintenance, use this disaster recovery plan to keep your business up and running. This plan provides a unique recovery strategy depending on the Salesforce Voice subsystem that becomes unavailable.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

The Salesforce Voice with Telephony Providers (formerly Service Cloud Voice) architecture contains these subsystems. 

- Salesforce Core. Salesforce Core is the internal Salesforce infrastructure that enables contact center reps, contact center supervisors, and Salesforce admins to use Service Cloud Voice.
- Service Cloud Real Time. Service Cloud Real Time is a Salesforce microservice that enables telephony providers to integrate telephony traffic with Service Cloud.
- Telephony provider system. The telephony provider system refers to the back-end telephony service that delivers voice and data infrastructure, and provides the telephony connection and IVR.

This plan describes how to recover when one of the subsystems undergoes an incident.

- **[Disaster Recovery for Salesforce Core](https://help.salesforce.com/s/articleView?id=service.voice_disaster_recovery_salesforce_core.htm&release=264.0.0&type=5)**  
    During a planned maintenance or an unplanned outage, Salesforce Core hosted in a first-party data center supports disaster recovery. In this case, the Salesforce Core uses the site switching disaster recovery mechanism with a recovery time objective of about 1 hour. If Salesforce Core is hosted in Hyperforce, Salesforce Core doesn’t support disaster recovery, because Hyperforce is designed for high availability with no outage.
- **[Disaster Recovery for Service Cloud Real Time](https://help.salesforce.com/s/articleView?id=service.voice_disaster_recovery_service_cloud_real_time.htm&release=264.0.0&type=5)**  
    Service Cloud Real Time hosted in Hyperforce doesn’t provide disaster recovery options because hyperforce is designed for High Availability (HA) with no outage.
- **[Disaster Recovery for Amazon Connect](https://help.salesforce.com/s/articleView?id=service.voice_disaster_recovery_amazon_connect.htm&release=264.0.0&type=5)**  
    Use Disaster Recovery to keep your contact center running when an Amazon Connect region has a planned maintenance or an unplanned outage. With Disaster Recovery, you can switch to a backup contact center, which runs on another Amazon Connect instance in a different region.
- **[Disaster Recovery for Voice Manually Integrated with Amazon Connect](https://help.salesforce.com/s/articleView?id=service.voice_dr_flex_provisioning.htm&release=264.0.0&type=5)**  
    To use global sign-in with Active-Active connect configuration for disaster recovery, you must complete the required AWS setup, activate Amazon Connect Global Resiliency (ACGR), and add the attributes specific to disaster recovery in the contact center definition XML file.
- **[Disaster Recovery for Partner Telephony](https://help.salesforce.com/s/articleView?id=service.voice_disaster_recovery_partner_telephony.htm&release=264.0.0&type=5)**  
    Disaster recovery mechanisms for Salesforce Voice with Partner Telephony depend on the outage scenario affecting system components such as Salesforce Core, Omni, Salesforce RealTime, and the telephony provider.
- **[Disaster Recovery Limitations](https://help.salesforce.com/s/articleView?id=service.voice_disaster_recovery_limitations.htm&release=264.0.0&type=5)**  
    Salesforce Voice(formerly Service Cloud Voice) has some limitations when you set up, activate, or use Disaster Recovery. Consider these limitations before setting up disaster recovery.

#### See Also

- [Knowledge Article: Routing Work with Omni-Channel Fallback Mode](https://help.salesforce.com/s/articleView?id=002186102&type=1&language=en_US)