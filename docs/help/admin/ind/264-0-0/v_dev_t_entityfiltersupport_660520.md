---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc674018406264e15bf71f8df44743418ba40b98959ecece7de5b3bac45f527e
title: EntityFilterSupport
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_entityfiltersupport_660520.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_entityfiltersupport_660520.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ca3b832665b4eec8dc20f7427e6961da8e083ddfce0141741483741e85b7fa2
description: Run a set of Vlocity entity filters against a set of objects.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# EntityFilterSupport

Run a set of Vlocity entity filters against a set of objects.

**Interface**

VlocityOpenInterface

**Input Parameters**

methodName

Required

Type: String

The name of the method to execute, for example, executeFilters

input

Required

Type: Map<String, Object>

The input map includes the following:

- objectIds
    
    Type: List<Id>
    
    List of object IDs to evaluate. The value type is List<Id>, and it is nillable if the sObjectsList parameter is passed.
- sObjectsList
    
    Type: List<sObject>
    
    List of sObjects to evaluate. The value type is List<SObject>, and it is nillable if the objectsIds parameter is passed.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    One of the two parameters listed above must exist. If both parameters are passed, the implementation uses objectsIds.
- entityFilterIds
    
    Type: List<Id>
    
    List of entity filter IDs to evaluate. The value type is List<Id> and it is not nillable.
- fieldsToQuery
    
    Type: List<String>
    
    Additional fields to query for the sObject. The value type is List<String> and it is nillable.
- variablesMap
    
    Type: Map<String, Object>
    
    Map of the variable names to values. The value type is Map<String, Object> and it is nillable.
- variableNameToType
    
    Type: Map<String, String>
    
    Map of variable names to types. The value type is Map<String, Object> and it is nillable.

output

Required

Type: Map<String, Object>

The output map contains the following:

- `filterIdToObjectIds`
- `filterIdToEvaluation`
- `filterIdToFilter`
- `sObjectIdToSobject`
- `sObjectIdToItemWrapper`
- `objectIdToFilterEvaluation`

None of these items are nillable.

options

Required

Type: Map<String, Object>

Null

**Sample Code**

```
//The EntityFilterSupport class can invoke the filters using this sample syntax
//It assumes the presence of the following variables
//#objectIds : the ids for objects to evaluate.
//#entityFilterIds : the entity filter ids to evaluate objects against.
//#variablesMap : the map of variable to value.
//#variableNameToType : the map of variable to type.
EntityFilterSupport entityFilterInstance = new EntityFilterSupport();
Map<String, Object> filterInputVars = new Map<String, Object> ();
Map<String, Object> filterOutputVars = new Map<String, Object> ();
filterInputVars.put('objectIds', new List<Id> (objectIds.keyset()));
filterInputVars.put('entityFilterIds', new List<Id> (filterIds));
filterInputVars.put('variablesMap', variablesMap);
filterInputVars.put('variableNameToType', variableNameToType);
entityFilterInstance.invokeMethod('executeFilters', filterInputVars, filterOutputVars, null);
Map<Id, Set <Id>> filterIdToObjectIds = (Map<Id, Set<Id>>) filterOutputVars.get('filterIdToObjectIds');
Map<Id, Map<Id, Boolean>> objectIdToFilterEvaluation = (Map<Id, Map<Id, Boolean>>) filterOutputVars.get('objectIdToFilterEvaluation');
Map<Id, EntityFilter__c> filterIdToFilter = (Map<Id, EntityFilter__c>) filterOutputVars.get('filterIdToFilter');
```

**Related Implementations**

None