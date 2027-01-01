---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 675f25fee91e73cca6cd41cbc409dff67d64d79ba1095aef410933411a0a4cc0
title: Sync Rules for Named Queries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_syncconfig_sync_rules_named_queries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_syncconfig_sync_rules_named_queries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 718d88cf5152d7b6aee7ba249af7f55f293a1a45c7e0db02dfd53bd92640e7ea
description: Understand the named queries used to sync data between CG Cloud and CG Cloud Offline Mobile App.
products:
  - Consumer Goods
release: "264"
---
# Sync Rules for Named Queries

Understand the named queries used to sync data between CG Cloud and CG Cloud Offline Mobile App.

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

## Named Queries

  
| Named Query | SOQL | Description |
| --- | --- | --- |
| StoresVisited | Select RetailStoreId from Visit where visitorId = $User.Id And (PlannedVisitStartTime = LAST\_N\_DAYS:7 or PlannedVisiStartTime = NEXT\_N\_DAYS:14) And RetailStoreId !=null | Selects all store IDs from visits executed by the mobile user and are in the time range from last one week to next two weeks. |
| AccountContactsVisited | Select Id from Contact where AccountID in ::AccountsVisited:: | Selects all contact IDs where the account (store) related to the contact is visited by the user (::AccountsVisited::). |
| AccountsVisited | Select AccountID from RetailStore where ID in ::StoresVisited:: and AccountId !=null | Selects all account IDs related to the retail stores that are visited by the user `(::StoresVisited::)`. |
| AddressVisited | Select VisitorAddressId from Location where ID in ::LocationsVisited:: | Selects LocationVisitorAddress from location where id in `::LocationsVisited::`. |
| AllContactsVisited | Select Id from Contact where Id in ::AccountContactsVisited:: or Id in ::ContactsVisited:: | Selects all contact ids from the `::AccountContactsVisited::` and from the `::ContactsVisited::`. |
| AllOperatingHoursVisit | Select OperatingHoursId, PreferredVisitHoursId from RetailStore where Id in ::StoresVisited: | Selects operating hours ID and preferred visit hours id from the retail stores visited `(::storesVisited::)`. |
| AllTimeSlotVisit | Select Id from TimeSlot where OperatingHoursId in ::AllOperatingHoursVisit:: | Select the time slot ids from the relevant operating hours `(::AllOperatingHoursVisit::)`. |
| AllVisits | Select Id from Visit where Id in ::HistoricalVisits:: or Id in ::RelevantVisitsforUserCockpit:: | Selects all visits IDs from the historical visits `(::HistoricalVisits::)` and from visits relevant for the user cockpit `(::RelevantVisitsforUserCockpit::)`. |
| ContactsVisited | Select Primary Contact Id from RetailStore where Id in ::StoresVisited:: | Selects the primary contact ID related to the stores visited `(::StoresVisited::)`. |
| HistoricalVisits | Select Id from Visit where RetailStoreId in ::StoresVisited:: And (PlannedVisitStartTime = LAST\_N\_DAYS:60 or PlannedVisitEndTime = LAST\_N\_DAYS:60) | Selects visit IDs from Visit where storeID in ::StoresVisited and time ranges from the last two months to the next two months. |
| LocationsVisited | Select Locationid from RetailStore where ID in ::StoresVisited:: and locationid !=null | Selects all locations from RetailStore where id is in ::StoresVisited::. |
| RelevantVisitsforUserCockpit | Select Id from Visit where RetailStore Id in ::StoresVisited:: AND (PlannedVisitStartTime = LAST\_N)\_DAYS:7or PlannedVisitStartTime = NEXT\_N\_DAYS:14) | Selects visit IDs from Visit where store id is in ::StoresVisited:: and time ranges from last 7 days to next 14 days. |
| StoresVisited | Select RetailStoreId from Visit where visitorId = $User.Id And (PlannedVisitStartTime = LAST\_N\_DAYS:7 or PlannedVisiStartTime = NEXT\_N\_DAYS:14) And RetailStoreId !=null | Selects all store ids from visits executed by the mobile user and are in the time range from last one week to next two weeks. |