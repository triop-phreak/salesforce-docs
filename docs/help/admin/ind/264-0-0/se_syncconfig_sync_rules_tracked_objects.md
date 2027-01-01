---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bbb2ae3b2fca23677d242184c3bed17d0422b4f3299e1e5e881119dd1d97a59
title: Sync Rules for Tracked Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_syncconfig_sync_rules_tracked_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_syncconfig_sync_rules_tracked_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a6bab6f70a3a88a4f80707a84f0f5aa34073b86c51a01837810cabe8f77162f
description: Understand the tracked objects used to sync data between CG Cloud and CG Cloud Offline Mobile App.
products:
  - Consumer Goods
release: "264"
---
# Sync Rules for Tracked Objects

Understand the tracked objects used to sync data between CG Cloud and CG Cloud Offline Mobile App.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
              <strong>Unlimited</strong> editions with Consumer Goods
              Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
              licenses.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## Tracked Objects

These tracked objects have predefined filters.

  
| Object | SOQL | Description |
| --- | --- | --- |
| Account | Id in ::AccountsVisited:: | Selects accounts records using ::AccountsVisited:: |
| Address | Id in ::AddressVisited:: | Selects address records where ID is in ::AddressVisited:: |
| Contact | Id in ::AllContactsVisited:: | Selects contact records that have account id in ::AccountsVisited:: OR ID in ::ContactsVisited:: |
| OperatingHours | Id in ::AllOperatingHoursVisit:: | Selects operating hours ID and preferred visit hours ID from the retail stores visited (::storesVisited::). |
| TimeSlot | Id in ::AllTimeSlotVisit:: | Selects the time slot IDs from the relevant operating hours (::AllOperatingHoursVisit::). |
| Visit | Id in ::AllVisits:: | Syncs visits using ::historicalVisits:: or ::RelevantVisitsforUserCockpit:: |
| Location | Id in ::LocationsVisited:: | Selects all locations where ID is in ::LocationsVisited:: |
| RetailStore | Id in ::StoresVisited:: | Selects all retail stores using ::StoresVisited:: |
| ContentDocumentLink | Id in ('') | Salesforce objects required to synchronize files. |
| AssessmentTask | ParentId in ::RelevantVisitsforUserCockpit:: | Selects the assessment tasks related to the visits of the stores visited where planned start time is between past 7 days and next 14 days. |
| InStoreLocation | RetailStoreId in ::StoresVisited:: | Selects all InStoreLocations where RetailStore is contained in ::StoresVisited::. |
| RetailVisitKpi | Visit Id in ::RelevantVisitsforUserCockpit:: AND AssessmentTask.taskType in ('Other', 'InventoryCheck') | Same as assestment task but includes an additional filter to get only those records where the related assestment task is of type Other or Inventory Check. |
| cgcloud\_\_Sync\_Mobile\_App\_PL\_Repo\_\_c | $$NSBusiness\_Area\_\_c = $User.$$NSSales\_Org\_\_c | Selects the picklist repository records where the business area equals to the SalesOrg of the user. |
| cgcloud\_dev\_\_System\_Number\_Segment\_\_c | cgcloud\_dev\_\_System\_Number\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Tour\_Check\_\_c | cgcloud\_dev\_\_Tour\_Check\_\_c.cgcloud\_dev\_\_Active\_\_c=true | \- |
| cgcloud\_dev\_\_Tactic\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| Task | (RecordType.DeveloperName = 'User\_Notification' AND OwnerId = $User.Id AND IsRecurrence = false) OR (RecordType.DeveloperName = 'User\_Task' AND OwnerId = $User.Id AND Status <> 'Completed' AND Status <> 'Deferre | \- |
| cgcloud\_dev\_\_Promotion\_Hurdle\_Expression\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Contract\_Payment\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Account\_Task\_\_c | ID in ::TasksForResponsible:: | \- |
| cgcloud\_dev\_\_Trip\_List\_Account\_\_c | cgcloud\_dev\_\_Trip\_List\_\_r.cgcloud\_dev\_\_Responsible\_\_c=$User.Id | \- |
| cgcloud\_dev\_\_Mobile\_Link\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Tour\_\_c | Id IN ::ValidToursForUser:: | \- |
| cgcloud\_dev\_\_Inventory\_Transaction\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Inventory\_Transaction\_\_c | cgcloud\_dev\_\_Inventory\_\_c IN ::ValidPureUserInventories:: | \- |
| cgcloud\_dev\_\_Signature\_Flow\_Step\_\_c | cgcloud\_dev\_\_Signature\_Template\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c AND cgcloud\_dev\_\_Signature\_Template\_\_r.cgcloud\_dev\_\_Mobility\_Relevant\_\_c= | \- |
| cgcloud\_dev\_\_Signature\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c AND cgcloud\_dev\_\_Mobility\_Relevant\_\_c=true | \- |
| cgcloud\_dev\_\_Job\_Definition\_List\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Contract\_Product\_\_c | cgcloud\_dev\_\_Contract\_\_c IN ::ContractsForResponsible:: | \- |
| cgcloud\_dev\_\_Tour\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Unit\_of\_Measure\_\_c | cgcloud\_dev\_\_Product\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| User | Id IN ::AllUsersOfMobilitySalesOrg:: | \- |
| cgcloud\_dev\_\_User\_Setting\_\_c | cgcloud\_dev\_\_User\_\_c = $User.Id | \- |
| cgc\_sync\_dev\_\_Sync\_Mobile\_App\_Depl\_Pkg\_Inst\_\_c | cgc\_sync\_dev\_\_Recipient\_User\_\_c = $User.Id | \- |
| cgcloud\_dev\_\_Workflow\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Substitution\_\_c | Id IN ::RelevantSubstitution:: | \- |
| cgcloud\_dev\_\_Asset\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Contract\_\_c | Id IN ::ContractsForResponsible:: | \- |
| cgcloud\_dev\_\_Account\_Visit\_Setting\_\_c | cgcloud\_dev\_\_Account\_\_c IN ::RelevantAccountsForUser:: | \- |
| cgcloud\_dev\_\_Visit\_Job\_\_c | cgcloud\_dev\_\_Visit\_\_c IN ::RelevantCallsForCustomers:: | \- |
| cgcloud\_dev\_\_Visit\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Warehouse\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Vehicle\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Account\_Extension\_\_c | cgcloud\_dev\_\_Account\_\_c IN ::RelevantAccountsForUser:: | \- |
| cgcloud\_dev\_\_Account\_Manager\_\_c | cgcloud\_dev\_\_Account\_\_c IN ::ManagedAccountForUser:: AND cgcloud\_dev\_\_Valid\_From\_\_c <= NEXT\_N\_DAYS:14 AND cgcloud\_dev\_\_Valid\_Thru\_\_c >= LAST\_N\_DAYS:14 | \- |
| cgcloud\_dev\_\_Job\_List\_\_c | cgcloud\_dev\_\_Account\_\_c IN ::RelevantAccountsForUser:: AND cgcloud\_dev\_\_Valid\_From\_\_c <= NEXT\_N\_DAYS:14 AND cgcloud\_dev\_\_Valid\_Thru\_\_c >= LAST\_N\_DAYS:14 | \- |
| cgcloud\_dev\_\_Product\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Trip\_List\_\_c | cgcloud\_dev\_\_Responsible\_\_c=$User.Id | \- |
| cgcloud\_dev\_\_Tour\_Tour\_Check\_\_c | cgcloud\_dev\_\_Tour\_\_c IN ::ValidToursForUser:: | \- |
| cgcloud\_dev\_\_Tour\_Object\_Reference\_\_c | cgcloud\_dev\_\_Tour\_\_c IN ::ValidToursForUser:: | \- |
| cgcloud\_dev\_\_Inventory\_Control\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Contract\_Tactic\_\_c | cgcloud\_dev\_\_Contract\_\_c IN ::ContractsForResponsible:: | \- |
| cgcloud\_dev\_\_Inventory\_\_c | Id IN ::ValidPureUserInventories:: | \- |
| cgcloud\_dev\_\_Asset\_Audit\_\_c | cgcloud\_dev\_\_Visit\_\_c IN ::RelevantCallsForCustomers:: AND cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c AND cgcloud\_dev\_\_Sighted\_\_c = true | \- |
| cgcloud\_dev\_\_Job\_Definition\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Product\_Condition\_\_c | cgcloud\_dev\_\_Product\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Signature\_\_c | Id IN ::RelevantSignatures:: | \- |
| cgcloud\_dev\_\_Signature\_Attribute\_\_c | cgcloud\_dev\_\_Signature\_\_c in ::RelevantSignatures:: | \- |
| cgcloud\_dev\_\_User\_Document\_Template\_Activity\_\_c | cgcloud\_dev\_\_User\_Document\_Template\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_User\_Document\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c AND cgcloud\_dev\_\_Mobility\_Relevant\_\_c=true AND cgcloud\_dev\_\_Active\_\_c=true | \- |
| cgcloud\_dev\_\_Job\_Definition\_List\_\_c | Id IN ::RelevantActivity:: | \- |
| cgcloud\_dev\_\_Org\_Unit\_Hierarchy\_\_c | cgcloud\_dev\_\_Child\_Org\_Unit\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c AND cgcloud\_dev\_\_Parent\_Org\_Unit\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Org\_Unit\_User\_\_c | cgcloud\_dev\_\_Org\_Unit\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| PermissionSetAssignment | AssigneeId = $User.Id | \- |
| cgcloud\_dev\_\_CP\_Calculation\_Schema\_Determination\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_CP\_Calculation\_Schema\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Job\_DL\_Job\_Definition\_Template\_\_c | cgcloud\_dev\_\_Job\_Definition\_List\_\_c IN ::RelevantActivity:: | \- |
| cgcloud\_dev\_\_CP\_Pricing\_Condition\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c AND cgcloud\_dev\_\_Valid\_From\_\_c <= NEXT\_N\_DAYS:14 AND cgcloud\_dev\_\_Valid\_Thru\_\_c >= LAST\_N\_DAYS:14 AND ( cgcloud\_dev\_\_Replication\_Key\_id\_\_c = | \- |
| cgcloud\_dev\_\_Flatten\_Account\_Hierarchy\_\_c | cgcloud\_dev\_\_Account\_\_c IN ::RelevantAccountsForUser:: | \- |
| cgcloud\_dev\_\_Contract\_Payment\_\_c | Id IN ::ContractPaymentsForResponsible:: | \- |
| cgcloud\_dev\_\_Product\_Assortment\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Product\_Hierarchy\_\_c | cgcloud\_dev\_\_Child\_Product\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c AND cgcloud\_dev\_\_Parent\_Product\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Product\_Part\_\_c | cgcloud\_dev\_\_Child\_Product\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c AND cgcloud\_dev\_\_Parent\_Product\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Job\_Definition\_List\_Product\_\_c | cgcloud\_dev\_\_Job\_Definition\_List\_\_c IN ::StdJobDefinitionListsWithoutCustomers:: | \- |
| cgcloud\_dev\_\_Order\_Item\_Order\_Template\_Association\_\_c | cgcloud\_dev\_\_Order\_Template\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Order\_Item\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Order\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Order\_Template\_Product\_Selector\_Group\_\_c | cgcloud\_dev\_\_Order\_Template\_Id\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_User\_Document\_Activity\_\_c | cgcloud\_dev\_\_User\_Document\_\_c IN ::UsrDailyReports:: | \- |
| cgcloud\_dev\_\_User\_Document\_\_c | Id IN ::UsrDailyReports:: | \- |
| cgcloud\_dev\_\_CP\_Pricing\_Condition\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_CP\_Search\_Strategy\_Step\_\_c | cgcloud\_dev\_\_Search\_Strategy\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_CP\_Calculation\_Schema\_Step\_\_c | cgcloud\_dev\_\_Calculation\_Schema\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Account\_Org\_Unit\_\_c | cgcloud\_dev\_\_Account\_\_c IN ::RelevantAccountsForUser:: | \- |
| cgcloud\_dev\_\_Account\_Sales\_Data\_\_c | cgcloud\_dev\_\_Account\_\_c IN ::RelevantAccountsForUser:: | \- |
| SetupEntityAccess | SetupEntityType = 'CustomPermission' | \- |
| cgcloud\_dev\_\_System\_Number\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Order\_Item\_Inventory\_Transaction\_\_c | cgcloud\_dev\_\_Order\_Item\_Template\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_POS\_\_c | cgcloud\_dev\_\_Account\_\_c IN ::RelevantAccountsForUser:: | \- |
| cgcloud\_dev\_\_Contract\_Payment\_Tactic\_\_c | cgcloud\_dev\_\_Contract\_Payment\_\_c IN ::ContractPaymentsForResponsible:: | \- |
| cgcloud\_dev\_\_CP\_Search\_Strategy\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Condition\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Tour\_Template\_Tour\_Check\_\_c | cgcloud\_dev\_\_Tour\_Template\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Sales\_Organization\_User\_\_c | cgcloud\_dev\_\_User\_\_c IN ::AllUsersOfMobilitySalesOrg:: | \- |
| cgcloud\_dev\_\_POS\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Sales\_Organization\_\_c | Name = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Tour\_Template\_Object\_Reference\_\_c | cgcloud\_dev\_\_Tour\_Template\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Contract\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_CP\_Key\_Attribute\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Org\_Unit\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Workflow\_State\_Transition\_\_c | cgcloud\_dev\_\_Workflow\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Product\_Assortment\_Order\_Template\_\_c | cgcloud\_dev\_\_Order\_Template\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c AND cgcloud\_dev\_\_Product\_Assortment\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_CP\_Key\_Type\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Order\_Item\_Rule\_\_c | cgcloud\_dev\_\_Order\_Item\_Template\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Account\_Set\_Account\_\_c | cgcloud\_dev\_\_Account\_Set\_Account\_\_c IN ::RelevantAccountsForUser:: | \- |
| cgcloud\_dev\_\_Promotion\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Account\_Task\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Account\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Data\_Type\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Data\_Type\_Option\_\_c | cgcloud\_dev\_\_Data\_Type\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| Event | OwnerId = $User.Id AND StartDateTime<= NEXT\_N\_DAYS:14 AND EndDateTime>= LAST\_N\_DAYS:14 | \- |
| cgcloud\_dev\_\_Job\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Order\_\_c | Id IN ::RelevantOrders:: | \- |
| cgcloud\_dev\_\_Order\_Item\_\_c | cgcloud\_dev\_\_Order\_\_c IN ::RelevantOrders:: | \- |
| cgcloud\_dev\_\_System\_Number\_Last\_\_c | cgcloud\_dev\_\_System\_Number\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| Product2 | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c OR cgcloud\_dev\_\_Sales\_Org\_\_c = null | \- |
| cgcloud\_dev\_\_Account\_Relationship\_\_c | cgcloud\_dev\_\_Account\_\_c IN ::RelevantAccountsForUser:: AND cgcloud\_dev\_\_Start\_Date\_\_c <= NEXT\_N\_DAYS:14 AND cgcloud\_dev\_\_End\_Date\_\_c >= LAST\_N\_DAYS:14 | \- |
| AssortmentProduct | AssortmentId IN ::SalesDocumentAssortments:: | \- |
| cgcloud\_dev\_\_Order\_Payment\_Inventory\_Transaction\_\_c | cgcloud\_dev\_\_Order\_Payment\_Template\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Order\_Payment\_Template\_\_c | cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Order\_Template\_Order\_Payment\_Template\_\_c | cgcloud\_dev\_\_Order\_Template\_\_r.cgcloud\_dev\_\_Sales\_Org\_\_c = $User.cgcloud\_dev\_\_Mobility\_Sales\_Org\_\_c | \- |
| cgcloud\_dev\_\_Order\_Payment\_\_c | cgcloud\_dev\_\_Order\_\_c IN ::RelevantOrders:: | \- |
| cgcloud\_dev\_\_User\_Accountable\_\_c | cgcloud\_dev\_\_User\_\_c IN ::AllUsersOfMobilitySalesOrg:: | \- |

These tracked objects don’t have any predefined filters:

- cgcloud\_\_System\_Setting\_\_c
- cgcloud\_dev\_\_Tactic\_\_c
- cgcloud\_dev\_\_Promotion\_Reward\_Product\_\_c
- cgcloud\_dev\_\_Promotion\_Hurdle\_\_c
- cgcloud\_dev\_\_Tactic\_Product\_\_c
- cgcloud\_dev\_\_Sales\_Folder\_Sell\_Sheet\_\_c
- cgcloud\_dev\_\_Sales\_Folder\_Template\_\_c
- cgcloud\_dev\_\_Promotion\_Reward\_\_c
- cgcloud\_dev\_\_Promotion\_Sales\_Folder\_\_c
- cgcloud\_dev\_\_Product\_Assortment\_Store\_\_c
- cgcloud\_dev\_\_Listing\_Module\_\_c
- cgcloud\_dev\_\_Listing\_Classification\_\_c
- cgcloud\_dev\_\_Promotion\_Reward\_Group\_\_c
- cgcloud\_dev\_\_Custom\_Permission\_User\_Role\_Mapping\_\_c
- Asset
- cgcloud\_dev\_\_Promotion\_\_c
- cgcloud\_dev\_\_Job\_Definition\_List\_Account\_\_c
- cgcloud\_dev\_\_Job\_Definition\_List\_Account\_Set\_\_c
- cgcloud\_dev\_\_Product\_Listing\_Module\_\_c
- cgcloud\_dev\_\_Account\_Set\_\_c
- ContentDocument
- ContentVersion
- cgcloud\_dev\_\_Promotion\_Store\_\_c
- RecordType
- cgcloud\_dev\_\_Sales\_Folder\_\_c
- cgcloud\_dev\_\_Sell\_Sheet\_\_c
- cgc\_sync\_dev\_\_Sync\_Mobile\_App\_Depl\_Pkg\_\_c
- cgcloud\_dev\_\_Historic\_Product\_\_c
- cgc\_sync\_dev\_\_Sync\_Named\_Fetch\_Tree\_Nodes\_\_c
- AssessmentIndicatorDefinition
- ProductCategory
- ProductCategoryProduct
- ProductCatalog
- Assortment
- cgcloud\_dev\_\_Account\_Receivable\_\_c