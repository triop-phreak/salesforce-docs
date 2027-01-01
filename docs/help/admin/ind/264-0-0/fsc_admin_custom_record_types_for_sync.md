---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18c7c03b4426597e73e45046c92538c2817d4ccfd48ffe429a335b9ea476e185
title: Specify Custom Record Types for Synchronization (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_custom_record_types_for_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_custom_record_types_for_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cb75aadafa79995b1b53f697e68e1d921b16a19010884ad1edb68627dbcede5
description: Specify custom record types to synchronize next and last interactions on Account.
products:
  - Financial Services
release: "264"
---
# Specify Custom Record Types for Synchronization (Managed Package)

Specify custom record types to synchronize next and last interactions on Account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

1. From **Setup** in the Quick Find box, enter Custom Metadata Types, and then select **Custom Metadata Types**.
2. Click **Manage Records** next to InteractionFieldUpdate.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note By default, AdvisorEventRecordType and AdvisorTaskRecordType configurations are available. These records include AdvisorEvent and AdvisorTask record types for calculation in next and last interaction dates.
3. Click **New**.
4. Enter a label.
5. Specify the Object Name, such as Event.
6. Specify the Record Type Name, such as ClientAssociateEvent.
7. Save your changes.