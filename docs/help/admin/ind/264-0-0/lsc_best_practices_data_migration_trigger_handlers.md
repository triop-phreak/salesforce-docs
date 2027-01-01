---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e29fed5038f39c294f9de2cad59d111113bb9000df448ffb845be22101259d56
title: Trigger Handler Best Practices During Data Migration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_best_practices_data_migration_trigger_handlers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_best_practices_data_migration_trigger_handlers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 050dfb06e16d148e3ca45ca2f550404d451332f84f1308c4ab2605cfc7025300
description: Trigger handlers are important to maintain data sanity. However, keeping all trigger handlers enabled during data migration can lead to slow performance or hit governor limits. Make sure to review the trigger handler documentation and understand the purpose of each trigger handler.
products:
  - Life Sciences
release: "264"
---
# Trigger Handler Best Practices During Data Migration

Trigger handlers are important to maintain data sanity. However, keeping all trigger handlers enabled during data migration can lead to slow performance or hit governor limits. Make sure to review the trigger handler documentation and understand the purpose of each trigger handler.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Bypass Life Sciences Cloud Trigger Handlers

There are two ways to bypass Life Sciences Cloud trigger handlers during data migration.

- Create a user with the Salesforce Integration license type. In the Permission Set License Assignments for the user, click Edit Assignments, and then grant the Salesforce API Integration permission set license, which includes the Skip Life Sciences Trigger Handlers permission to bypass all trigger handlers. This only bypasses the trigger handlers for integration users. For all other users, these handlers continue to run. This can significantly increase the data load performance. However, this places the responsibility on customers to ensure data sanity during data migration. This approach is most suitable for environments that are live with active users.
- Disable handlers selectively from the Admin Console in the Life Sciences Commercial app. This disables the trigger handler for all users in the system. This approach is most suitable for environments that aren't yet live with active users.

Here are the trigger handlers that have equivalent jobs that you can run after data loads. You can disable these handlers from the Admin Console during data loads.

   
| Object | Handler Name | Description | Job |
| --- | --- | --- | --- |
| Account | NewAccountSampleLimitInitHandlerforHCO | Disable this trigger handler during data loads. Run the job post data loads and Sample Limits setup is completed. | Admin Console -> Sample Limits Tile -> Sample Limit Jobs -> Assign Sample Limit Templates to Accounts |
| Account | NewAccountSampleLimitInitHandler | Disable this trigger handler during data loads. Run the job post data loads and Sample Limits setup is completed. | Admin Console -> Sample Limits Tile -> Sample Limit Jobs -> Assign Sample Limit Templates to Accounts |
| ContactPointEmail | ContactPointEmailPopulateHandler | Updates healthcare provider records to maintain an accurate list of associated email addresses whenever contact point email records are created, modified, removed, or restored. This update ensures that the EmailIds field on the healthcare provider record reflects the current related email addresses and avoids unnecessary processing. | Admin Console --> Search Before Create --> General Settings --> Search Before Create Jobs |
| ContactPointPhone | ContactPointPhoneHandler | Updates healthcare provider records to maintain an accurate list of associated phone numbers whenever contact point phone records are created, modified, removed, or restored. This update ensures that the PhoneNumbers field on the healthcare provider record reflects the current related telephone numbers and prevents redundant processing. | Admin Console --> Search Before Create --> General Settings --> Search Before Create Jobs |
| ContactPointSocial | ContactPointSocialPopulateHandler | Updates healthcare provider records to maintain an accurate list of associated social media handles whenever contact point social records are created, modified, removed, or restored. This update ensures that the SocialIdentifiers field on the healthcare provider record reflects the current related social handles and prevents unnecessary execution. | Admin Console --> Search Before Create --> General Settings --> Search Before Create Jobs |
| HealthcareProvider | HealthcareProviderHandler | Manages updates to healthcare provider records after creation, restoration, or modification. This trigger fetches and updates related email addresses, phone numbers, social identifiers, specialties, and NPI from their respective related records, while also preventing self-calling updates. | Admin Console --> Search Before Create --> General Settings --> Search Before Create Jobs |
| HealthcareProviderNpi | HealthcareProviderNpiHandler | Updates healthcare provider records to maintain the correct National Provider Identifier (NPI) whenever healthcare provider NPI records are created, modified, removed, or restored. This update ensures that the NationalProviderIdentifier field on the healthcare provider record reflects the current associated NPI and avoids unnecessary execution. | Admin Console --> Search Before Create --> General Settings --> Search Before Create Jobs |
| HealthcareProviderSpecialty | HealthcareProviderSpecialityHandler | Updates healthcare provider records to maintain an accurate list of associated specialty types whenever healthcare provider specialty records are created, modified, removed, or restored. This update ensures that the Specialities field on the healthcare provider record reflects the current related specialties and avoids redundant processing. | Admin Console --> Search Before Create --> General Settings --> Search Before Create Jobs |
| ProviderVisitChangedEvent | VisitChangedEventShareHandler | Creates Visit shares for every user or group with sharing access to the visit's parent account, regardless of territory alignment. A user with access to an account can view all its visits, including visits created outside their aligned territories. | Admin Console -> Territories -> Visit Share Management Jobs |
| ProviderVisitChangedEvent | PVChangedEventUpdateAccountTerrInfo | Processes provider visit changed events and updates provider visit related fields on Provider Account Territory Information records. | Admin Console -> Visit Administration-> Visit Jobs -> Provider Account Territory Information Job |

Consider disabling these trigger handlers for historical data load purpose.

  
| Object | Handler Name | Description |
| --- | --- | --- |
| ALL | StagePathPermissionsHandler | Enforces permissions defined in Life Sciences workflows. Validates whether users can create, edit, or delete records or work with related files at the current stage in the workflow path. Shows an error message if users don’t have permission to perform actions at that workflow stage. |
| ContentDocument | ContentDocumentLockHandler | Prevents delete operation to Documents linked to Submitted Visits or related entities. |
| ContentDocumentLink | ContentDocumentLinkLockHandler | Prevents insert/delete operation to Document Links for Submitted Visits or related entities. |
| Expense | ExpenseLockHandler | Prevents insert/update/delete operation on Expense if it is locked. |
| ExpenseParticipant | ExpenseParticipantLockHandler | Prevents insert/update/delete operation on ExpenseParticipant/Allocations if it is locked. |
| LifeScienceEmail | EmailQueueImmediateHandler | Handles emails that are sent immediately instead of from a batch job. |
| ProductDisbursement | ProductDisbursementInventoryOpCreation | Creates a corresponding Inventory Operation record when a disbursement is made. |
| ProductDisbursement | ProductDisbursementSubmitLockHandler | Prevents modifications to Product Disbursement records when the related Visit record is in a locked state, that is, when the visit is signed or submitted. |
| ProviderVisit | PVUpdateChildFieldsHandler | Maintains data consistency for group visits by syncing child provider visit records with the parent provider visit records. Automatically updates key fields (Planned Visit Start Time, Planned Visit End Time, and Channel) when the parent visit is modified. |
| ProviderVisit | RemoteSessionInvitationPVHandler | Manages remote session invitations by creating video calls, email notifications, and session keys for provider visit records. |
| ProviderVisit | PVLockHandler | Prevents editing provider visit data based on the visit's status and signature state to maintain data integrity. |
| ProviderVisitDtlProductMsg | ProviderVisitDtlProductMsgLockHandler | Locks the ProviderVisitDtlProductMsg record when Visit is Submitted or Signed. |
| ProviderVisitMarketingItem | ProviderVisitMarketingItemLockHandler | Locks the ProviderVisitMarketingItem record when Visit is Submitted or Signed. |
| ProviderVisitProdDetailing | ProviderVisitProdDtlLockHandler | Locks the ProviderVisitProdDetailing record when Visit is Submitted or Signed. |
| ProviderVisitProdDiscussion | ProviderVisitProdDiscussionLockHandler | Locks the ProviderVisitProdDiscussion record when Visit is Submitted or Signed. |
| ProviderVisitRqstSample | ProviderVisitRqstSampleLockHandler | Locks the ProviderVisitRqstSample record when Visit is Submitted or Signed. |
| TerritoryUserDowntime | TUDBHValidationHandler | Prevents the creation of time off territory records with start and end times outside of the org's business hours. |
| TerritoryUserDowntime | TUDVisitValidationHandler | Prevents the creation of time off territory during a visit. |
| TerritoryUserDowntime | TUDHolidayValidationHandler | Prevents the creation of time off territory records on holidays. |
| TerritoryUserDowntime | TUDOverlapHandler | Prevents the creation of overlapping time off territory records. |
| TerritoryUserDowntime | TUDEventValidationHandler | Prevents the creation of time off territory during a general event. |
| Visit | VisitLockHandler | Prevents editing visit data based on the status and signature state to maintain data integrity. |
| Visit | VisitTimeOffValidationHandler | Prevents scheduling a visit that conflicts with a time-off territory to support scheduling efficiency and accurate visit reporting. |
| Visit | VisitLifeScienceAccountListLinkHandler | Clears the Life Science Account List field on the provider visit record if the Planned Start Time is changed on a visit created by applying a routine. |
| Visit | VisitHolidayValidationHandler | Prevents scheduling a visit on holidays or outside of business hours to maintain compliance with company policies. |
| Visit | VisitPopulateEndTimeHandler | Calculates and sets the visit's Planned End Time by adding the default duration defined in the “Set blank date/time in Planned Start Time” Visit Administration setting in the Admin Console. |
| Visit | FutureVisitLimitValidationHandler | Prevents scheduling visits beyond the limit specified in the “Future Visit Limit in Days” setting in Visit Administration in the Admin Console. |
| Visit | VisitUpdateChildFieldsHandler | Maintains data consistency in group visits by synchronizing child visit records with their parent visits. Automatically updates key fields (Planned Visit Start Time, Planned Visit End Time, and Channel) when the parent visit is modified. |
| Visit | VisitConflictValidationHandler | Prevents scheduling another visit for the same account on the same day and by the same user to avoid double-booking. |
| Visit | VisitDelayReasonHandler | Clears the previously entered reason for delay if a user changes the visit date and time and the date no longer exceeds the submission delay threshold. |
| Visit | VisitCascadeDeleteHandler | Deletes attendee visits automatically when the parent group visit is deleted, maintaining data integrity. |
| Visit | VisitSurveyInviteCascadeDeleteHandler | Deletes survey invitations linked to a visit when a visit is deleted, and prevents deleting them if the visit is submitted to maintain data integrity. |
| Visit | RemoteSessionInvitationVisitHandler | Manages remote session invitations by creating video calls, email notifications, and session keys for visit records. |
| Visit | VisitMyBestTimeValidationHandler | Prevents scheduling visits outside of best times defined for the account address and user's territory, improving scheduling efficiency and aligning with account availability. |
| Visitor | VisitorLockHandler | Prevents insert/update/delete operation on Visitor if it's locked. |

#### See Also

- [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.")
- [Trigger Handlers by Object](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handlers_objects.htm&release=264.0.0&type=5 "Review the names, descriptions, and trigger conditions of the trigger handlers associated with each object.")