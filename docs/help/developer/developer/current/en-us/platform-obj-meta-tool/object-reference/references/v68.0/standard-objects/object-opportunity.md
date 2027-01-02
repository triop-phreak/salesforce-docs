---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0a46decb3ba9b433f84912baae73e1b3c9284ff2af2008fd7f9b0d7ed494d26
title: Opportunity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-opportunity.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d51552597b333c492f05f394b692531d7ed4c61ccb911b21993d57746710b901
products:
  - Salesforce Platform
---
# Opportunity

Represents an opportunity, which is a sale or pending deal.

**note:** When importing opportunity data, users need the Set Audit Fields upon Record Creation permission to assign values to audit fields such as `CreatedDate`. Audit fields are automatically updated during API operations unless you set these fields yourself.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### ActivityMetricId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ActivityMetric
- **Relationship type:** relationship
- **Refers to:** [ActivityMetric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-activitymetric.html)

### ActivityMetricRollupId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ActivityMetricRollup
- **Relationship type:** relationship
- **Refers to:** ActivityMetricRollup

### AgeInDays

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 52.0

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update

### CampaignId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** Campaign
- **Relationship type:** relationship
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html)

### CloseDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update

### ConnectionReceivedId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 11.0
- **Relationship name:** ConnectionReceived
- **Relationship type:** relationship
- **Refers to:** [PartnerNetworkConnection](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnernetworkconnection.html)

### ConnectionSentId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 11.0
- **Relationship name:** ConnectionSent
- **Relationship type:** relationship
- **Refers to:** [PartnerNetworkConnection](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnernetworkconnection.html)

### ContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 46.0
- **Relationship name:** Contact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### ContractId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 31.0
- **Relationship name:** Contract
- **Relationship type:** relationship
- **Refers to:** [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html)

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### ExpectedRevenue

- **Type:** currency
- **Properties:** Filter, Nillable, Sort

### ExportStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 62.0

### Fiscal

- **Type:** string
- **Properties:** Filter, Nillable, Sort

### FiscalQuarter

- **Type:** int
- **Properties:** Nillable

### FiscalYear

- **Type:** int
- **Properties:** Nillable

### ForecastCategory

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### ForecastCategoryName

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 12.0

### HasOpenActivity

- **Type:** boolean
- **Properties:** Defaulted on create, Group
- **Introduced:** API version 35.0
- **Default value:** false

### HasOpportunityLineItem

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasOverdueTask

- **Type:** boolean
- **Properties:** Defaulted on create, Group
- **Introduced:** API version 35.0
- **Default value:** false

### HasUnlikelyToCloseInsight

- **Type:** boolean
- **Properties:** Defaulted on create, Group
- **Introduced:** API version 53.0
- **Default value:** false

### IqScore

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 41.0

### IsClosed

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### IsExcludedFromTerritory2Filter

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 33.0
- **Default value:** false

### IsPriorityRecord

- **Type:** boolean
- **Properties:** Defaulted on create, Group
- **Introduced:** API version 53.0
- **Default value:** false

### IsPrivate

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### IsSplit

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 14.0
- **Default value:** false

### IsWon

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### LastActivityDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort

### LastActivityInDays

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 52.0

### LastAmountChangedHistoryId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 50.0
- **Relationship name:** LastAmountChangedHistory
- **Relationship type:** relationship
- **Refers to:** [OpportunityHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityhistory.html)

### LastCloseDateChangedHistoryId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 50.0
- **Relationship name:** LastCloseDateChangedHistory
- **Relationship type:** relationship
- **Refers to:** [OpportunityHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityhistory.html)

### LastStageChangeDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 52.0

### LastStageChangeInDays

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 52.0

### LastSyncTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 68.0

### LeadSource

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Opportunity.

### NextStep

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### OpportunityScoreId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** OpportunityScore
- **Relationship type:** relationship
- **Refers to:** OpportunityScore

### PartnerAccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 8.0
- **Relationship name:** PartnerAccount
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### Pricebook2Id

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 2.0
- **Relationship name:** Pricebook2
- **Relationship type:** relationship
- **Refers to:** [Pricebook2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebook2.html)

### Probability

- **Type:** percent
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update

### PushCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0

### StageName

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update

### SyncedQuoteId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 18.0
- **Relationship name:** SyncedQuote
- **Relationship type:** relationship
- **Refers to:** [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html)

### Territory2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 33.0
- **Relationship name:** Territory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

### TerritoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 7.0
- **Relationship name:** Territory
- **Relationship type:** relationship
- **Refers to:** [Territory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory.html)

### TopInsightId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** TopInsight
- **Relationship type:** relationship
- **Refers to:** [TopInsight](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-topinsight.html)

### TotalOpportunityQuantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 7.0

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

## Usage

Use the Opportunity object to manage information about a sale or pending deal. You can also sync this object with a child Quote. To update an Opportunity, your client application needs Edit permission on opportunities. You can create, update, delete, and query Attachment records associated with an opportunity via the API. To split credit for an opportunity among multiple opportunity team members, use the OpportunitySplit object.

Client applications can also create or update opportunity objects by converting a Lead with `convertLead()`.

**note:** On opportunities and opportunity products, the workflow rules, validation rules, and Apex triggers fire when an update to a child opportunity product or schedule causes an update to the parent record. This means your custom application logic is enforced when there are updates to the parent record, ensuring higher data quality and compliance with your organization’s business policies.

## Sample Code—Java

This code starts the sync between an object and a child quote.

```
public void startQuoteSync() {
         Opportunity opp = new Opportunity(); 
         opp.setId(new ID("006D000000CpOSy")); 
         opp.setSyncedQuoteId(new ID("0Q0D000000002OZ")); 
   // Invoke the update call and save the results
   try {
      SaveResult[] saveResults = binding.update(new SObject[] {opp});
      // check results and do more processing after the update call ...
   }
   catch (Exception ex) {
      System.out.println("An unexpected error has occurred." + ex.getMessage());
      return;
 }
}
```

This code stops the sync between an object and a child quote.

```
public void stopQuoteSync() {
         Opportunity opp = new Opportunity(); 
         opp.setId(new ID("006D000000CpOSy")); 
         opp.setFieldsToNull(new String[]  {"SyncedQuoteId"} );
   // Invoke the update call and save the results
   try {
      SaveResult[] saveResults = binding.update(new SObject[] {opp});
      // check results and do more processing after the update call ...
   }
   catch (Exception ex) {
      System.out.println("An unexpected error has occurred." + ex.getMessage());
      return;
 }
}
```

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OpportunityChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 44.0.

- [OpportunityFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md): Introduced in API version 18.0.

- [OpportunityHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityhistory.md)

- [OpportunityOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityownersharingrule.md)

- [OpportunityShare](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityshare.md)

## Additional Considerations

If you are using `before` triggers to set `Stage` and `Forecast Category` for an opportunity record, the behavior is as follows:

- If you set `Stage` and `Forecast Category`, the opportunity record contains those exact values.
- If you set `Stage` but not `Forecast Category`, the `Forecast Category` value on the opportunity record defaults to the one associated with trigger `Stage`.
- If you reset `Stage` to a value specified in an API call or incoming from the user interface, the `Forecast Category` value should also come from the API call or user interface. If no value for `Forecast Category` is specified and the incoming `Stage` is different than the trigger `Stage`, the `Forecast Category` defaults to the one associated with trigger `Stage`. If the trigger `Stage` and incoming `Stage` are the same, the `Forecast Category` is not defaulted.

If you are cloning an opportunity with products, the following events occur in order:

**note:** If errors occur on an opportunity product, you must return to the opportunity and fix the errors before cloning.

If any opportunity products contain unique custom fields, you must null them out before cloning the opportunity.

- The parent opportunity is saved according to the [order of execution](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_order_of_execution.htm).
- The opportunity products are saved according to the [order of execution](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_order_of_execution.htm).

