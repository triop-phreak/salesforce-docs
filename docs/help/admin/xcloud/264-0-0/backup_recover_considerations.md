---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d0b0cd6484c756223ab2ed5245fa2f5ccae58434d825d1813f7ca80c7acfea5
title: Salesforce Backup & Recover Next Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd1857f2613b6da0ceb96c504821385127711df0127a9fb507c6d319ab78890c
description: Before using Salesforce Backup & Recover Next, review these considerations.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Salesforce Backup & Recover Next Considerations

Before using Salesforce Backup & Recover Next, review these considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

Salesforce Backup & Recover Next supports the backup of standard and custom Salesforce objects, including all available fields, and files, such as attachments and content documents.

Currently, Salesforce Backup & Recover Next doesn't support custom big objects, Event Log Objects, KAV (Knowledge Base Articles) objects, and the listed data objects.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This list isn't exhaustive and we update it regularly.

 
| Salesforce Object | Salesforce Object |
| --- | --- |
| AccountUserTerritory2View | InterfaceFieldMapping |
| AcceptedEventRelation | LightningUriEvent |
| ActionableListMember | LightningUriEventStream |
| ActivityMetric | ListViewChartInstance |
| ActivityMetricRollup | ListViewEvent |
| ActivityUsrConnectionStatus | ListViewEventStream |
| AdminSetupEvent | LoginAsEvent |
| AdminSetupEventStream | LoginAsEventStream |
| AnalyticsBotSession | LoginEvent |
| ApexLimitEvent | LoginEventStream |
| ApexPageInfo | LogoutEvent |
| ApexTypeImplementor | LogoutEventStream |
| ApiAnomalyEventStore | Metric |
| ApiEvent | MetricDataLinkHistory |
| ApiEventStream | MetricHistory |
| AppTabMember | MetricOwnerSharingRule |
| AuraDefinition | NetworkUserHistoryRecent |
| AuraDefinitionInfo | OauthToken |
| BackgroundOperationResult | ObjectMetadataTag |
| BotAnalytics | ObjectRelatedUrl |
| BotEventLog | OmniRoutingEventStore |
| BulkApiResultEventStore | OutboundEngagementTmplView |
| CollaborationGroupRecord | OutgoingEmail |
| ColorDefinition | OutgoingEmailRelation |
| ContentFolderItem | OwnerChangeOptionInfo |
| ContentFolderMember | PermissionSetEventStore |
| ContentNote | PicklistValueInfo |
| ContentHubItem | PlatformAction |
| CredentialStuffingEventStore | Publisher |
| DatacloudAddress | RecentFieldChange |
| DatacloudCompany | RecordActionHistory |
| DatacloudContact | RecordRecommendation |
| DatacloudDandBCompany | RecordVisibility |
| DatacloudSocialHandle | RelationshipDomain |
| DataEncryptionKey | RelationshipInfo |
| DataStatistics | ReportEvent |
| DataType | ReportEvent |
| DcsnTblSourceObjectRecord | ReportEventStream |
| DcSocialProfile | SalesforcePayment |
| DcSocialProfileHandle | SalesOrder\_\_xe |
| DecisionTable | SalesStore |
| DecisionTableDataset | SearchLayout |
| DecisionTableRecordset | SessionHijackingEventStore |
| DeclinedEventRelation | SiteDetail |
| EmbeddedServiceDetail | SubscriberPackage |
| EngagementHistory | SubscriberPackageVersion |
| EnqueueOrderSummary | TabDefinition |
| EntityParticle | TenantUsageEntitlement |
| EventLogFile | ThreatDetectionFeedback |
| FeedComment | UriEvent |
| FeedItem | UriEventStream |
| FieldChangeSnapshot | UserAppMenuItem |
| FieldHistoryArchive | UserEntityAccess |
| FileEventStore | UserFieldAccess |
| FlexQueueItem | UserProfileFeed |
| FlowDefinitionView | UserRecordAccess |
| FlowOrchestrationLog | Vote |
| FlowVariableView | WorkAccessOwnerSharingRule |
| FlowVersionView | WorkCoachingHistory |
| FormulaFunction | WorkCoachingOwnerSharingRule |
| FormulaFunctionAllowedType | WorkGoalCollaboratorHistory |
| FormulaFunctionCategory | WorkGoalHistory |
| GuestUserAnomalyEventStore | WorkGoalOwnerSharingRule |
| GoalHistory | WorkRewardFundHistory |
| GoalOwnerSharingRule | WorkRewardFundOwnerSharingRule |
| IconDefinition | WorkRewardFundTypeHistory |
| IdeaComment | WorkRewardFundTypeOwnerSharingRule |
| IdentityProviderEventStore | WorkRewardHistory |
| IdentityVerificationEvent | WorkRewardOwnerSharingRule |

Salesforce Backup & Recover Next doesn’t support objects missing any of the following fields

- SystemModstamp
- LastModifiedDate
- CreatedDate
- LoginDate

Despite this, some of these objects are supported in the first backup of the day only.

- ElectronicMediaUse
- PartnerNetworkRecordConnection
- CronJobDetail
- ContentDocumentSubscription
- ContentTagSubscription
- ContentFolderLink
- ContentUserSubscription
- ContentWorkspaceSubscription
- ContentBody
- concrete\_kav\_\_ViewStat
- concrete\_kav\_\_VoteStat
- FeedAttachment
- EngagementInterface

Salesforce Backup & Recover Next can back up certain objects but not restore them.

- Objects that require a higher permission level than `Modify All Data`
- Read-only objects

Salesforce Backup & Recover Next doesn't support certain file objects.

- Idea
- ContentNote
- WaveTemplateExternalData
- InsightsExternalData
- InsightsExternalDataPart

Embedded images are references to an image source in a Rich Text Area. When restoring an object with embedded images, the embedded image reference can break and not restore properly.