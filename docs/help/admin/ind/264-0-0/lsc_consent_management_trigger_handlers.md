---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25022b01a51f27cb80df95ce3a746c3aa0cc55d3f7bc1809dbdabb7586c3407e
title: Consent Management Trigger Handlers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_consent_management_trigger_handlers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_trigger_handlers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d4d6677e3b659fcf497e31922dff75da0a56103f97b22db840cc2b4ac3cd471
description: Use trigger handlers to help automate common consent management processes.
release: "264"
---
# Consent Management Trigger Handlers

Use trigger handlers to help automate common consent management processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud and the Life Sciences Cloud for Customer Engagement Add-On license</td></tr></tbody></table>

To share consent and compliance snapshot records with field users, we recommend turning on Account-Based Sharing instead of using the ConsentSharingHandler and ConsentSnapshotSharingHandler trigger handlers. When you turn on Account-Based Sharing, users get the same access to these records that they have to the linked account, and Salesforce doesn't create sharing records. To turn it on, see [Get Org Ready](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&release=264.0.0&type=5 "Complete tasks before you install the Life Sciences Cloud for Customer Engagement managed package in your org. The package installation process fails when you don’t complete these prerequisite tasks.").

   
| Name | Description | Trigger condition | Object Name |
| --- | --- | --- | --- |
| ConsentNameCommSubHandler | Handles name changes on CommSubscription records and updates related CommSubscriptionConsent records to reflect the new name. | beforeUpdate | CommSubscription |
| ConsentSharingHandler | Shares consent records with territories that are aligned with the account. We recommend turning on Account-Based Sharing to share consent records. | afterInsert | CommSubscriptionConsent |
| ConsentSnapshotSharingHandler | Shares consent snapshot records with territories that are aligned with the account. We recommend turning on Account-Based Sharing to share consent snapshot records. | afterInsert | CommSubConsentCmplSnpsht |
| ChangeOwnerContentDocumentLinkHandler | Handles changes to ContentDocument. | beforeUpdate, beforeDelete | ContentDocument |
| ConsentContentDocumentLinkHandler | Handles changes to ContentDocumentLink. | beforeInsert, beforeDelete | ContentDocumentLink |
| NewAlignmentConsentSharingHandler | Creates sharing records for Consent and Snapshot records based on territory assignments. | afterInsert, afterUpdate | ProviderAcctTerritoryInfo |
| ConsentUniqueRecordHandler | Handles changes to CommSubscriptionConsent and maintains unique records. | beforeInsert | CommSubscriptionConsent |
| ConsentGiverConsentHandler | It will enforce that the consent giver field must exist when the snapshot field has a value, and that the consent giver values in the snapshot and the consent record must match. | before insert , before update | CommunicationSubscriptionConsent |
| ConsentGiverSnapshotHandler | It will enforce that consent giver fields should exist. | before insert | Communication Subscription Consent Compliance Snapshots |