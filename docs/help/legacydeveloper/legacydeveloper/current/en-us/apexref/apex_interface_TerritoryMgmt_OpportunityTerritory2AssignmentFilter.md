---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 5ed71357f0b7ea47fbc114d553bf711f9ba153528cb64af0ea6c9c81b7c3d36a
title: OpportunityTerritory2AssignmentFilter Global Interface
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_interface_TerritoryMgmt_OpportunityTerritory2AssignmentFilter.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_TerritoryMgmt_OpportunityTerritory2AssignmentFilter.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5189415dbe5325b2bb233e4b42c779e41fdd27319cd1a36669113b305a852e5a
description: Apex interface that allows an implementing class to assign a single territory to an opportunity.Returns the mapping of opportunities to territory IDs. When Salesforce invokes this method, it supplies the list of opportunity IDs, except for opportunities that have been excluded from territory assignment (IsExcludedFromTerritory2Filter=false).
---
# OpportunityTerritory2AssignmentFilter Global Interface

Apex interface that allows an implementing class to assign a single territory to an opportunity.

## Namespace

[TerritoryMgmt](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_TerritoryMgmt.htm#apex_namespace_TerritoryMgmt "The TerritoryMgmt namespace provides an interface used for territory management.")

## Usage

Method called by Opportunity Territory Assignment job to assign territory to opportunity. Input is a list of (up to 1000) opportunityIds that have IsExcludedFromTerritory2Filter=false. Returns a map of OpportunityId to Territory2Id, which is used to update the Territory2Id field on the Opportunity object.

- **[OpportunityTerritory2AssignmentFilter Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_TerritoryMgmt_OpportunityTerritory2AssignmentFilter.htm#apex_TerritoryMgmt_OpportunityTerritory2AssignmentFilter_methods)**
- **[OpportunityTerritory2AssignmentFilter Example Implementation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_TerritoryMgmt_OpportunityTerritory2AssignmentFilter.htm#apex_interface_TerritoryMgmt_OpportunityTerritory2AssignmentFilter_Example)**

## OpportunityTerritory2AssignmentFilter Methods

The following are methods for OpportunityTerritory2AssignmentFilter.

- **[getOpportunityTerritory2Assignments(opportunityIds)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_TerritoryMgmt_OpportunityTerritory2AssignmentFilter.htm#apex_TerritoryMgmt_OpportunityTerritory2AssignmentFilter_getOpportunityTerritory2Assignments)**  
    Returns the mapping of opportunities to territory IDs. When Salesforce invokes this method, it supplies the list of opportunity IDs, except for opportunities that have been excluded from territory assignment (IsExcludedFromTerritory2Filter=false).

### getOpportunityTerritory2Assignments(opportunityIds)

Returns the mapping of opportunities to territory IDs. When Salesforce invokes this method, it supplies the list of opportunity IDs, except for opportunities that have been excluded from territory assignment (IsExcludedFromTerritory2Filter=false).

#### Signature

public Map<Id,Id> getOpportunityTerritory2Assignments(List<Id> opportunityIds)

#### Parameters

- **opportunityIds**:
    
    Type: [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[Id](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_id.htm#apex_methods_system_id "Contains methods for the ID primitive data type.")\> Opportunity IDs.

#### Return Value

Type: Map<[Id](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_id.htm#apex_methods_system_id "Contains methods for the ID primitive data type."),[Id](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_id.htm#apex_methods_system_id "Contains methods for the ID primitive data type.")\>

A key value pair associating each Territory ID to an Opportunity ID.

## OpportunityTerritory2AssignmentFilter Example Implementation

This is an example implementation of the TerritoryMgmt.OpportunityTerritory2AssignmentFilter interface.

/\*\*\* Apex version of the default logic.
\* If opportunity's assigned account is assigned to
\*  Case 1: 0 territories in active model
\*            then set territory2Id = null
\*  Case 2: 1 territory in active model
\*            then set territory2Id = account's territory2Id
\*  Case 3: 2 or more territories in active model
\*            then set territory2Id = account's territory2Id that is of highest priority.
\*            But if multiple territories have same highest priority, then set territory2Id = null 
\*/
global without sharing class OppTerrAssignDefaultLogicFilter implements TerritoryMgmt.OpportunityTerritory2AssignmentFilter { 
    /\*\*
     \* No-arg constructor.
     \*/ 
     global OppTerrAssignDefaultLogicFilter() {}

     /\*\*
      \* Get mapping of opportunity to territory2Id. The incoming list of opportunityIds contains only those with IsExcludedFromTerritory2Filter=false.
      \* If territory2Id = null in result map, clear the opportunity.territory2Id if set.
      \* If opportunity is not present in result map, its territory2Id remains intact.
      \*/
    global Map<Id,Id> getOpportunityTerritory2Assignments(List<Id> opportunityIds) { 
        Map<Id, Id> OppIdTerritoryIdResult = new Map<Id, Id>();

        // Get the active territory model Id
        Id activeModelId = getActiveModelId();

        if(activeModelId != null){
            List<Opportunity> opportunities =
              \[SELECT Id, AccountId, Territory2Id FROM Opportunity WHERE Id IN :opportunityIds WITH SYSTEM\_MODE\];
            Set<Id> accountIds = new Set<Id>();
            // Create set of parent accountIds
            for(Opportunity opp:opportunities){
                if(opp.AccountId != null){
                    accountIds.add(opp.AccountId);
                    }
                }

                Map<Id,Territory2Priority> accountMaxPriorityTerritory = getAccountMaxPriorityTerritory(activeModelId, accountIds);

            // For each opportunity, assign the highest priority territory if there is no conflict, else assign null.
            for(Opportunity opp: opportunities){
               Territory2Priority tp = accountMaxPriorityTerritory.get(opp.AccountId);
               // Assign highest priority territory if there is only 1.
              if((tp != null) && (tp.moreTerritoriesAtPriority == false) && (tp.territory2Id != opp.Territory2Id)){
                   OppIdTerritoryIdResult.put(opp.Id, tp.territory2Id);
               }else{
                   OppIdTerritoryIdResult.put(opp.Id, null);
               }
            }
        }
        return OppIdTerritoryIdResult;
    }
    
    /\*\*
      \* Query assigned territoryIds in active model for given accountIds.
      \* Create a map of accountId to max priority territory.
      \*/
     private Map<Id,Territory2Priority> getAccountMaxPriorityTerritory(Id activeModelId, Set<Id> accountIds){
        Map<Id,Territory2Priority> accountMaxPriorityTerritory = new Map<Id,Territory2Priority>();
        for(ObjectTerritory2Association ota:\[SELECT ObjectId, Territory2Id, Territory2.Territory2Type.Priority FROM ObjectTerritory2Association WHERE objectId IN :accountIds AND Territory2.Territory2ModelId = :activeModelId WITH SYSTEM\_MODE\]){
            Territory2Priority tp = accountMaxPriorityTerritory.get(ota.ObjectId);

            if((tp == null) || (ota.Territory2.Territory2Type.Priority > tp.priority)){
                // If this is the first territory examined for account or it has greater priority than current highest priority territory, then set this as new highest priority territory.
                tp = new Territory2Priority(ota.Territory2Id,ota.Territory2.Territory2Type.priority,false);
            }else if(ota.Territory2.Territory2Type.priority == tp.priority){
                // The priority of current highest territory is same as this, so set moreTerritoriesAtPriority to indicate multiple highest priority territories seen so far.
                tp.moreTerritoriesAtPriority = true;
            }
            
            accountMaxPriorityTerritory.put(ota.ObjectId, tp);
        }
        return accountMaxPriorityTerritory;
    }


    /\*\*
     \* Get the Id of the Active Territory Model.
     \* If none exists, return null.
     \*/
    private Id getActiveModelId() {
        List<Territory2Model> models = \[SELECT Id FROM Territory2Model WHERE State = 'Active' WITH SYSTEM\_MODE\];
        Id activeModelId = null;
        if(models.size() == 1){
            activeModelId = models.get(0).Id;
        }

        return activeModelId;
    }

    /\*\*
    \* Helper class to help capture territory2Id, its priority, and whether there are more territories with same priority assigned to the account.
    \*/
    private with sharing class Territory2Priority {
        public Id territory2Id { get; set; }
        public Integer priority { get; set; }
        public Boolean moreTerritoriesAtPriority { get; set; }

        Territory2Priority(Id territory2Id, Integer priority, Boolean moreTerritoriesAtPriority){
            this.territory2Id = territory2Id;
            this.priority = priority;
            this.moreTerritoriesAtPriority = moreTerritoriesAtPriority;
        }
    }
}