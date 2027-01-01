---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29355518ecb0b41a5e08870ed43dea65178a46dcf0fe40ab0605594f737d54c5
title: Understand Supported Salesforce Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_objects_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_objects_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32adcd36c69075c6cdd535c578778ab41fa88cb1184ffcf8e991b846606d32e7
description: Ensure your data is fully protected by reviewing which Salesforce objects are supported in backups. By default, backups include history, share, and feed objects. Configure backups to include knowledge articles or custom big objects.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Understand Supported Salesforce Objects

Ensure your data is fully protected by reviewing which Salesforce objects are supported in backups. By default, backups include history, share, and feed objects. Configure backups to include knowledge articles or custom big objects.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_example.png)

Example

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_tip.png)

Tip To reduce backup duration and enhance data security, exclude history, share, or feed objects if your business doesn't require them in the backup.

## Backup Considerations

Backup & Recover doesn't support objects with more than 2.147 billion records.

## What's Supported for Backup

Backups include these components:

- Standard and custom Salesforce objects, including all available fields.
- Metadata components backed up as part of the MetaData Backup Service.
- Files, such as attachments and content documents.
- Chatter feeds and attachments.

## Unsupported Objects

The API can't query or fully back up Event Log Objects and the objects listed in the table.

 
| Salesforce Object | Salesforce Object |
| --- | --- |
| AccountUserTerritory2View | LoginAsEvent |
| ActivityMetric | LoginAsEventStream |
| ActivityMetricRollup | LoginEvent |
| ActivityUsrConnectionStatus | LoginEvent |
| AdminSetupEvent | LoginEventStream |
| AdminSetupEventStream | LogoutEvent |
| AnalyticsBotSession | LogoutEventStream |
| ApexLimitEvent | Metric |
| ApexPageInfo | MetricDataLinkHistory |
| ApexTypeImplementor | MetricHistory |
| ApiEvent | MetricOwnerSharingRule |
| ApiEventStream | NetworkUserHistoryRecent |
| AppTabMember | OauthToken |
| AuraDefinitionInfo | OmniRoutingEventStore |
| BackgroundOperationResult | OutgoingEmail |
| BotAnalytics | OutgoingEmailRelation |
| BotEventLog | OwnerChangeOptionInfo |
| BulkApiResultEventStore | PermissionSetEventStore |
| CollaborationGroupRecord | PicklistValueInfo |
| ColorDefinition | PlatformAction |
| ContentFolderItem | Publisher |
| ContentFolderMember | RecentFieldChange |
| ContentNote | RecordActionHistory |
| ContentHubItem | RecordRecommendation |
| DatacloudAddress | RecordVisibility |
| DatacloudCompany | RelationshipDomain |
| DatacloudContact | RelationshipInfo |
| DatacloudDandBCompany | ReportEvent |
| DatacloudSocialHandle | ReportEventStream |
| DataStatistics | SalesforcePayment |
| DataType | SalesOrder\_\_xe |
| DcSocialProfile | SalesStore |
| DcSocialProfileHandle | SearchLayout |
| EmbeddedServiceDetail | SiteDetail |
| EngagementHistory | SubscriberPackage |
| EnqueueOrderSummary | SubscriberPackageVersion |
| EntityParticle | TabDefinition |
| FieldChangeSnapshot | TenantUsageEntitlement |
| FieldHistoryArchive | UriEvent |
| FlexQueueItem | UriEventStream |
| FlowDefinitionView | UserAppMenuItem |
| FlowVariableView | UserEntityAccess |
| FlowVersionView | UserFieldAccess |
| FormulaFunction | UserProfileFeed |
| FormulaFunctionAllowedType | UserRecordAccess |
| FormulaFunctionCategory | Vote |
| GoalHistory | WorkAccessOwnerSharingRule |
| GoalOwnerSharingRule | WorkCoachingHistory |
| IconDefinition | WorkCoachingOwnerSharingRule |
| IdeaComment | WorkGoalCollaboratorHistory |
| IdentityProviderEventStore | WorkGoalHistory |
| IdentityVerificationEvent | WorkGoalOwnerSharingRule |
| InterfaceFieldMapping | WorkRewardFundHistory |
| LightningUriEvent | WorkRewardFundOwnerSharingRule |
| LightningUriEventStream | WorkRewardFundTypeHistory |
| ListViewChartInstance | WorkRewardFundTypeOwnerSharingRule |
| ListViewEvent | WorkRewardHistory |
| ListViewEventStream | WorkRewardOwnerSharingRule |

#### See Also

- [Event Log Objects](https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_event_log_objects.htm&type=5&language=en_US)