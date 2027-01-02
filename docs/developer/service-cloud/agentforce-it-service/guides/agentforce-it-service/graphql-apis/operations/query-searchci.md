---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be52b4952ffe2d28d89494e6ea1ceb6b908a85ee62b0a4497cfa140ded363109
title: Search Configuration Items
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/operations/query-searchci.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/query-searchci.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 003bc4aa460ba27807b8fafe0be9730adff228b44c1d6c812a0636119f4b1620
products:
  - Agentforce IT Service
---

# Search Configuration Items

Perform a paginated search across configuration items with filtering and sorting options. Returns a list of configuration items that match the search criteria.

## Special Access Rules

To query configuration items, you must have the following user permissions:

-   IT Service Configuration Item Type Manager
-   IT Service Configuration Item Owner
-   IT Service Configuration Item Type Reader

## Request

### JSON example

```nolang
query SearchCI {
  searchCI(
    searchObject: {
      pageSize: 10
      filters: [
        {
          field: ci_tags_key_value_id
          operator: EQUALS
          values: ["764952:859952"]
        },
        {
          field: first_discovered_on
          operator: GREATER_THAN
          values: ["1700000000000"]
        }
      ]
      sort: [
        {
          sortKey: SD_ApNa
          sortOrder: ASC
        }
      ]
      cursor_position: "W251bGwsIjE3NjE4MDQ1OTExMzYiLCIzMjc2ODAxIl0="
    }
  ) {
    totalCount
    pageSize
    next_cursor
    hasMoreRecords
    data {
      id
      CustomAttributeField
      SD_Co
      SD_LoBaPo
      SD_LoBaSt
      SD_SeSt
      SD_LaTeAr
      SD_AuScGrN
      SD_DeCa
      ciTags {
        totalElements
        ciTags {
          tagId
          tagValueId
        }
      discoveryInformation {
        firstDiscoverdBy
        firstDiscoveredOn
      }
    }
  }
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`searchObject`|[SearchObject](#searchobject-properties)|An object containing filter criteria, pagination parameters, and sort options for the search query.|Required|66.0|

## SearchObject Properties

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`cursor_position`|String|A Base64-encoded cursor string used for pagination. Use the next_cursor value from the previous response to fetch the next page of results.|Optional|66.0|
|`filters`|[FilterCriteria](#filtercriteria-properties)|An array of filter criteria objects that define the conditions to apply when searching configuration items.|Optional|66.0|
|`pageSize`|Integer|The maximum number of configuration item records to return in each page of results. If not specified, the value defaults to 10 records per page. The maximum value is 20.|Optional|66.0|
|`sort`|[SortCriteria](#sortcriteria)|An array of sort criteria objects that specify how to order the search results.|Optional|66.0|

## FilterCriteria Properties

Use FilterCriteria to filter search results based on field values.

```nolang
{
  "field": "id",
  "operator": "EQUALS",
  "values": [
    "101020"
  ]
}
```

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`field`|`SearchableField` (enumeration of type string)|The field name to use for filtering the search results. For valid values, see [Valid field Values](#filtercriteria-properties).|Required|66.0|
|`operator`|`FilterOperator` (enumeration of type string)|The comparison operator to use for filtering. For valid values, see [Valid operator Values](#filtercriteria-properties).|Required|66.0|
|`values`|Array of String|An array of values to match against the specified field. For `EQUALS` provide exactly one value. For `IN` provide one or more values.|Required|66.0|

**Valid `field` Values**

**note:** In addition to the fields listed in the table, you can search on any custom attribute marked as filterable in the UI.

|Value|Label|
|-----|-----|
|`id`|Unique ID|
|`ci_tags_key_value_id`|Tag Key+Value Pair, or Key-Only Tag. Valid operator values: `EQUALS`, `NOT_EQUALS`, `IN`, and `NOT_IN`.|
|`ci_tags_key_id`|Tag Key Only. Valid operator values: `EQUALS` and `NOT_EQUALS`.|
|[`ci_type`](https://developer.salesforce.com/docs/service/agentforce-it-service/graphql-api-agentic-it-service-canonical.md#ci-types-and-attributes)|Configuration item yype|
|`ci_type_developer_name`|Configuration item type developer name|
|`created_at`|Created time|
|`created_by_source`|Source that created the configuration item. Valid operator values: `EQUALS`, `NOT_EQUALS`, `IN`, and `NOT_IN`.|
|`first_discovered_on`|First discovery date. Valid operator values: `GREATER_THAN`, `GREATER_THAN_OR_EQUAL`, `LESS_THAN`, `LESS_THAN_OR_EQUAL`, `IS_BETWEEN`, and `NOT_BETWEEN`.|
|`first_discovered_by`|First discoverer. Valid operator values: `EQUALS`, `NOT_EQUALS`, `IN`, and `NOT_IN`.|
|`last_discovered_by`|Last discoverer. Valid operator values: `EQUALS`, `NOT_EQUALS`, `IN`, and `NOT_IN`.|
|`last_discovered_on`|Last discovered date. Valid operator values: `GREATER_THAN`, `GREATER_THAN_OR_EQUAL`, `LESS_THAN`, `LESS_THAN_OR_EQUAL`, `IS_BETWEEN`, and `NOT_BETWEEN`.|
|`last_discovery_source_name`|Discovery source name. Valid operator values: `EQUALS`, `NOT_EQUALS`, `IN`, and `NOT_IN`.|
|`last_discovery_source_timestamp`|Discovery source timestamp. Valid operator values: `GREATER_THAN`, `GREATER_THAN_OR_EQUAL`, `LESS_THAN`, `LESS_THAN_OR_EQUAL`, `IS_BETWEEN`, and `NOT_BETWEEN`.|
|`updated_at`|Last modified time|
|`SD_ApNa`|Application name|
|`SD_AsId`|Asset ID|
|`SD_AsNa`|Asset name|
|`SD_AwLoBaN`|AWS load balancer name|
|`SD_CiLo`|Configuration Item Location|
|`SD_CiOw`|Configuration Item Owner|
|`SD_CiOwGr`|Configuration Item Owner Group|
|`SD_Co`|Company|
|`SD_DeId`|Device ID/Deployment ID|
|`SD_DeLo`|Device Location|
|`SD_DeMaNa`|Device Manufacturer Name|
|`SD_DeMoNa`|Device Model Name|
|`SD_DeNa`|Device Name|
|`SD_DeSeNu`|Device Serial Number|
|`SD_De`|Description|
|`SD_DnHoNa`|DNS Host Name|
|`SD_EsNa`|ESXi Name|
|`SD_GrNa`|Group Name|
|`SD_HaVe`|Hardware Vendor|
|`SD_HoNa`|Host Name|
|`SD_ImNu`|IMEI Number|
|`SD_InNa`|Instance Name|
|`SD_InOw`|Instance Owner|
|`SD_IpAd`|IP Address|
|`SD_LiPrNa`|License Product Name|
|`SD_Ma`|Manufacturer|
|`SD_MeMa`|Memory Manufacturer|
|`SD_MoNu`|Model Number|
|`SD_NeHo`|Network Host|
|`SD_NeInNa`|Network Interface Name|
|`SD_NoNa`|Node Name|
|`SD_OpSy`|Operating System|
|`SD_OsTy`|OS Type|
|`SD_OsVe`|OS Vendor|
|`SD_PrDnNa`|Private DNS Name|
|`SD_PrIpAd`|Private IP Address|
|`SD_PrNa`|Process Name/Processor Name|
|`SD_PuDnNa`|Public DNS Name|
|`SD_PuIpAd`|Public IP Address|
|`SD_Re`|Region|
|`SD_SeNu`|Serial Number|
|`SD_SeIpAd`|Server IP Address|
|`SD_SeNa`|Server Name|
|`SD_SoNa`|Software Name|
|`SD_WeNa`|Website Name|
|`SD_WeTi`|Website Title|
|`SD_St`|Status|
|`SD_OsCl`|OS Class|
|`SD_Usu`|UsedBy (User)|
|`SD_UsuGr`|UsedBy (User Group)|
|`SD_MaAd`|MAC Address|

**Valid `operator` Values**

|Value|Description|
|-----|-----------|
|`CONTAINS`|Matches if the field contains the specified value. Use with exactly one value in the values array.|
|`ENDS_WITH`|Matches if the field value ends with the specified value. Use with exactly one value in the values array.|
|`EQUALS`|Matches a single exact value. Use with exactly one value in the values array.|
|`GREATER_THAN`|Matches if the field value is greater than the specified value. Use with exactly one value in the values array.|
|`GREATER_THAN_OR_EQUAL`|Matches if the field value is greater than or equal to the specified value. Use with exactly one value in the values array.|
|`IN`|Matches any value in a list. Use with multiple values in the values array.|
|`IS_BETWEEN`|Matches if the field value is between two specified values (inclusive). Use with exactly two values in the values array.|
|`IS_EMPTY`|Matches if the field is empty or null. The values array should be empty or omitted.|
|`LESS_THAN`|Matches if the field value is less than the specified value. Use with exactly one value in the values array.|
|`LESS_THAN_OR_EQUAL`|Matches if the field value is less than or equal to the specified value. Use with exactly one value in the values array.|
|`NOT_BETWEEN`|Matches if the field value is not between two specified values (inclusive). Use with exactly two values in the values array.|
|`NOT_CONTAINS`|Matches if the field does not contain the specified value. Use with exactly one value in the values array.|
|`NOT_EMPTY`|Matches if the field is not empty or null. The values array should be empty or omitted.|
|`NOT_EQUALS`|Does not match a single exact value. Use with exactly one value in the values array.|
|`NOT_IN`|Does not match any value in a list. Use with multiple values in the values array.|
|`STARTS_WITH`|Matches if the field value starts with the specified value. Use with exactly one value in the values array.|

## SortCriteria

Use SortCriteria to specify how search results should be ordered.

```nolang
{
  "sortKey": "SD_ApNa",
  "sortOrder": "ASC"
}
```

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`sortKey`|`sortFields` (enumeration of type string)|The field name to use for sorting the search results. Valid values are the same as for the `field` parameter. See [Valid field Values](#filtercriteria-properties).|Required|66.0|
|`sortOrder`|`SortOrder` (enumeration of type string)|The sort direction for the results. Values are `ASC` (Ascending) or `DESC` (Descending).|Required|66.0|

## Response

### JSON example

This example is a sample response from the `searchCI` query.

```nolang
{
  "data": {
    "searchCI": {
      "totalCount": 50,
      "hasMoreRecords": true,
      "lastModifiedOn": "1764831587989",
      "data": [
        {
          "id": 19026901,
          "name": "Phoenix Server",
          "discoveryInformation": {
            "firstDiscoveredBy": "AWS",
            "firstDiscoveredOn": 1710000000000
          },
          "ciTags": {
            "totalCount": 2,
            "ciTags": [
              {
                "keyId": 764952,
                "valueId": 859952
              },
              {
                "keyId": 764953,
                "valueId": 859953
              }
            ]
          }
        },
        {
          "id": 19026902,
          "name": "Atlas Server",
          "ciTags": {
            "totalCount": 1,
            "ciTags": [
              {
                "keyId": 764952,
                "valueId": 859952
              }
            ]
          }
        }
      ]
    }
  }
}
```

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`totalCount`|Integer|The total number of configuration item records that match the search criteria across all pages, regardless of pagination.|66.0|
|`hasMoreRecords`|Boolean|Indicates whether additional pages of results are available. Returns true if there are more records beyond the current page, false if this is the last page.|66.0|
|`data`|[CI]|An array of configuration item objects returned for the current page of results. Each object contains the fields requested in the query for matching configuration items.|66.0|
|`lastModifiedOn`|String|The date and time the record was last updated.|68.0|

**note:** When using the `searchCI` operation, you can request any available attribute to be included in the response. The attributes you can include:

-   Standard Attributes: Many attributes are available out-of-the-box.
-   Custom Attributes: You can create and include custom attributes using the sObject API.

Add any attribute using its Developer Name (for example, `SD_AsNa`—Asset Name) to specify exactly which information you want to receive for your Configuration Items (CIs).

