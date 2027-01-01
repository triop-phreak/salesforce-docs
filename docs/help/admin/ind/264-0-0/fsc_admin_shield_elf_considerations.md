---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e36878057200e9c962bc904fafcaf8fb11d02d0bc73391744182bdf05f8848eb
title: Considerations for Monitoring User Activity with Event Log Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_shield_elf_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_shield_elf_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15aaeee4071ddcfec118f70f58f406a8597a20c9db41985ebf6d689f48e70f4f
description: Event log files contain the granular details of user activity. Information about these user activities, known as events, let you swiftly identify abnormal behavior and safeguard data. Refer to these considerations when retrieving event log files that are stored in the EventLogFile API object.
products:
  - Financial Services
release: "264"
---
# Considerations for Monitoring User Activity with Event Log Files

Event log files contain the granular details of user activity. Information about these user activities, known as events, let you swiftly identify abnormal behavior and safeguard data. Refer to these considerations when retrieving event log files that are stored in the EventLogFile API object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

    
| Event Type | View Client | Create Client | Edit Client | Create Household |
| --- | --- | --- | --- | --- |
| ViewClient (sObject type Account) | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-global/_corporate/images/checkmark.png) | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-global/_corporate/images/checkmark.png) | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-global/_corporate/images/checkmark.png) |   |
| ViewClient (sObject type Contact) | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-global/_corporate/images/checkmark.png) | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-global/_corporate/images/checkmark.png) | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-global/_corporate/images/checkmark.png) |   |
| ViewClientDetailsTab (sObject type Account) | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-global/_corporate/images/checkmark.png) | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-global/_corporate/images/checkmark.png) | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-global/_corporate/images/checkmark.png) |   |
| CreateClient (sObject type Account) |   | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-global/_corporate/images/checkmark.png) |   |   |
| CreateClient (sObject type Contact) |   | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-global/_corporate/images/checkmark.png) |   |   |
| EditClient (sObject type Account) |   |   | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-global/_corporate/images/checkmark.png) |   |
| EditClient (sObject type Contact) |   |   | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-global/_corporate/images/checkmark.png) |   |
| ViewHousehold (sObject type Account) |   |   |   | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-global/_corporate/images/checkmark.png) |
| ViewHouseholdDetailsTab (sObject type Account) |   |   |   | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-global/_corporate/images/checkmark.png) |

- Creating a household creates a standard account record.
- Creating a client from an account or contact list view creates a standard account or contact record, respectively. The corresponding account or contact part of the client that is typically created automatically is not tracked as a separate event.

All Financial Services Cloud activities are tracked as standard event types.

#### See Also

- [Using Event Monitoring](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm)