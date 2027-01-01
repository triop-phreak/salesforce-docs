---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62dda41e58d9a60cc05d664e8b003be15121ae9acaa8eff9809ce086b6034541
title: MemberObjectSelector:getMemberObjects Method
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_memberobjectselector_getmemberobjects_method_661755.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_memberobjectselector_getmemberobjects_method_661755.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e93cae5a0dd420bf89cf5dc9a5a3d1db2b7d4f4826173dac7633656b208f05ca
description: Supports the custom grouping of multi-service point members. Gets a list of member objects and the total number of records.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# MemberObjectSelector:getMemberObjects Method

Supports the custom grouping of multi-service point members. Gets a list of member objects and the total number of records.

## Interface

MSMemberObjectSelector Interface

## Class

MemberObjectSelector Class

## Signature

```
global override Boolean invokeMethod(String methodName, Map<String, Object> input, Map<String, Object> output, Map<String, Object> option)
```

## Usage

Gets a list of member objects and the total number of records.

## Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d327924e68">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d327924e73">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d327924e78">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d327924e68 ">
              <p style="margin-bottom:0;">input</p>
            </td>
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d327924e73 ">
              <p style="margin-bottom:0;">Map</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d327924e78 ">
              <p style="margin-bottom:0;">Map &lt;String, Object&gt;&nbsp;of the required input parameters for the method.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d327924e68 ">
              <p style="margin-bottom:0;">output</p>
            </td>
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d327924e73 ">
              <p style="margin-bottom:0;">Map</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d327924e78 ">
              <p style="margin-bottom:0;">Map &lt;String, Object&gt; to store the result value.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d327924e68 ">
              <p style="margin-bottom:0;">option</p>
            </td>
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d327924e73 ">
              <p style="margin-bottom:0;">Map</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d327924e78 ">
              <p style="margin-bottom:0;">Map &lt;String, Object&gt; of the optional input parameters for the method.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d327924e68 ">
              <p style="margin-bottom:0;">methodName</p>
            </td>
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d327924e73 ">
              <p style="margin-bottom:0;">String</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d327924e78 ">
              <p style="margin-bottom:0;">The name of the method that you want to use. In this case: getMemberObjects</p>
            </td>
          </tr>
        </tbody>
      </table>

## Input Data

Here's an example of the input data for this method.

```
{
  "parentId": "0063h000008hVAZAA2",
  "contextId": "0Q03h000000UJV7CAO",
  "offset": 0,
  "pageSize": 30,
  "memberType": "ServicePoint",
  "cartType": "Quote"
}
```

## Output Data

Here's an example of the output data returned by this method.

```
{
  "messages": [],
  "displaySequence": -1,
  "Id": {
    "value": "a4g3h000001IP3pAAG",
    "previousValue": null,
    "originalValue": null,
    "messages": [],
    "label": null,
    "hidden": null,
    "fieldName": null,
    "editable": null,
    "dataType": null,
    "alternateValues": null,
    "actions": {}
  },
  "shannan_v109_1__MarketIdentifier__c": {
    "value": "82732927",
    "previousValue": null,
    "originalValue": null,
    "messages": [],
    "label": null,
    "hidden": null,
    "fieldName": null,
    "editable": null,
    "dataType": null,
    "alternateValues": null,
    "actions": {}
  },
  "shannan_v109_1__PremisesId__r": {
    "shannan_v109_1__StreetAddress__c": "lone Street",
    "shannan_v109_1__City__c": "San Francisco",
    "shannan_v109_1__PostalCode__c": "30080"
  },
  "shannan_v109_1__UtilityProvider__c": {
    "value": "Other",
    "previousValue": null,
    "originalValue": null,
    "messages": [],
    "label": null,
    "hidden": null,
    "fieldName": null,
    "editable": null,
    "dataType": null,
    "alternateValues": null,
    "actions": {}
  },
  "shannan_v109_1__AverageMonthlyUsage__c": {
    "value": 24,
    "previousValue": null,
    "originalValue": null,
    "messages": [],
    "label": null,
    "hidden": null,
    "fieldName": null,
    "editable": null,
    "dataType": null,
    "alternateValues": null,
    "actions": {}
  },
  "shannan_v109_1__LoadProfile__c": {
    "value": "SMB Low",
    "previousValue": null,
    "originalValue": null,
    "messages": [],
    "label": null,
    "hidden": null,
    "fieldName": null,
    "editable": null,
    "dataType": null,
    "alternateValues": null,
    "actions": {}
  },
  "shannan_v109_1__VoltageLevel__c": {
    "value": "Low",
    "previousValue": null,
    "originalValue": null,
    "messages": [],
    "label": null,
    "hidden": null,
    "fieldName": null,
    "editable": null,
    "dataType": null,
    "alternateValues": null,
    "actions": {}
  }
}
```

## Example

Example of implementing this method.

```
global class CustomMemberObjectSelectorImpl extends vlocity_cmt.MemberObjectSelector {
    private static String nsPrefix = 'vlocity_cmt__';

    global override Boolean invokeMethod(String methodName, Map < String, Object > input, Map < String, Object > output, Map < String, Object > option) {
      //set SObject as ServicePoint
      if (input.get('sObjectType') == null) {
        throw new CustomMemberObjectSelectorException('Cannot find Sobject type of member object.');
      }

      if (input.get('onlyTheseFieldList') == null) {
        input.put('onlyTheseFieldList', new List < String > {
          'Id',
          'Name'
        });
      }

      if (methodName.equals('getMemberObjects')) {
        getMemberObjects(input, output, option);
      }

      return false;
    }

    private void getMemberObjects(Map < String, Object > input, Map < String, Object > output, Map < String, Object > option) {
      //Account Hierarchy for ContextId. 
      Set < Id > accountIds = (Set < Id > ) input.get('accountIds');
      //All premises belonging to accounts in :accountIds.
      Set < Id > premisesIds = (Set < Id > ) input.get('premisesIds');
      //If QuoteMemberFieldName__c or OrderMemberFieldName__c columns are not empty, we exclude these members from the query.
      Set < Id > excludeIds = (Set < Id > ) input.get('excludeIds');
      //Fields to query based on Group Object types.
      List < String > fieldList = (List < String > ) input.get('onlyTheseFieldList');
      //Group Object type. Ex:- ServicePoint.
      SObjectType groupObjectType = (SObjectType) input.get('sObjectType');
      String objectName = String.valueOf(groupObjectType);
      //Filter conditions from UI to add in the query.
      String filters = (String) input.get('filters');
      //CpqMemberType__mdt based on Group Object type.
      CpqMemberType__mdt memberType = (CpqMemberType__mdt) input.get('memberTypeMDT');

      List < String > conditionList = new List < String > ();
      if (excludeIds != null) {
        conditionList.add('Id NOT IN :excludeIds');
      }

      if (accountIds != null) {
        String fieldName;
        if (groupObjectType == Account.SObjectType) {
          fieldName = 'Id';
        } else if (groupObjectType == Employee__c.SObjectType) {
          fieldName = nsPrefix + 'AccountId__c';
        }
        if (fieldName != null) {
          conditionList.add(fieldName + ' IN :accountIds');
        }
      }

      if (premisesIds != null) {
        String fieldName;
        if (groupObjectType == ServicePoint__c.SObjectType) {
          fieldName = nsPrefix + 'PremisesId__c';
        } else if (groupObjectType == Premises__c.SObjectType) {
          fieldName = 'Id';
        }

        if (fieldName != null) {
          conditionList.add(fieldName + ' IN :premisesIds');
        }
      }

      if (String.isNotBlank(filters)) {
        conditionList.add('(' + filters + ')');
      }

      if (memberType != null) {
        String recordType = (String) memberType.get(nsPrefix + 'RecordType__c');
        if (String.isNotBlank(recordType)) {
          conditionList.add('RecordType.DeveloperName = :recordType');
        }
        String recordFilters = (String) memberType.get(nsPrefix + 'RecordFilters__c');
        if (String.isNotBlank(recordFilters)) {
          conditionList.add('(' + recordFilters + ')');
        }
      }

      String conditions = '';
      if (!conditionList.isEmpty()) {
        conditions = String.join(conditionList, ' AND ');
        input.put('queryCondition', conditions);
      }

      output.put('records', Database.query(getQuery(input, null, null)));

      //Boolean field to either return TotalCount or not.
      Boolean getTotalCount = (Boolean) input.get('getTotalCount');
      if (getTotalCount != null && getTotalCount) {
        String query = 'Select count() From ' + objectName;
        if (String.isNotBlank(conditions)) {
          query += ' Where ' + conditions;
        }
        output.put('totalCount', Database.countQuery(query));
      }
    }

    global class CustomMemberObjectSelectorException extends Exception {}
```