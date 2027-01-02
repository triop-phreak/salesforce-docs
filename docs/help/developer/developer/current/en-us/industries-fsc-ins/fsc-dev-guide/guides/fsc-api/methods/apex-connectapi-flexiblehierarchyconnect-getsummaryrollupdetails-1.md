---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b8f16ac49d8216ff19cf5a495f5a163fc270110d1399383d07fe41edb82ebc7
title: getFlexibleHierarchySummaryRollupDetails(hierarchyId, nodeMeasureType, offset)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/methods/apex-connectapi-flexiblehierarchyconnect-getsummaryrollupdetails-1.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-flexiblehierarchyconnect-getsummaryrollupdetails-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd0128e3fe56faca5d083e28663eeb61bdce60ea13472221bdb7bf976714b1c8
products:
  - Financial Services
---

# `getFlexibleHierarchySummaryRollupDetails(hierarchyId, nodeMeasureType, offset)`

Get paginated summary rollup records for a flexible hierarchy and a rollup type.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.FlexibleHierarchySummaryRollupDetailsRepresentation getFlexibleHierarchySummaryRollupDetails(String hierarchyId, String nodeMeasureType, Integer offset)`



## Parameters



- _hierarchyId_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      ID of the flexible hierarchy whose summary rollup records you want to get.

- _nodeMeasureType_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      Type of rollup to return. The value must match a `nodeMeasureType` value in the `summaryRollupList` property of the flexible hierarchy configuration.

- _offset_

    - : Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)

      Number of nodes to skip from the root, in breadth-first order, before returning the next page of summary rollup records. The value must be `0` or greater. To get the first page, specify null or `0`. To get the next page, specify the `nextOffset` value from the previous response. The default value is `0`.

## Return Value

Type: [`ConnectApi.FlexibleHierarchySummaryRollupDetailsRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/output-classes/apex-connectapi-output-flexible-hierarchy-summary-rollup-details.md)

## Example




```nolang
public static void sample_getFlexibleHierarchySummaryRollupDetails() {
    // Get the hierarchy configuration to retrieve the node measure type.
    ConnectApi.FlexibleHierarchyConfigRepresentation config =
        ConnectApi.FlexibleHierarchyConnect.getFlexibleHierarchyConfig(
            HIERARCHY_ID,
            'graph'
        );

    String nodeMeasureType;

    if (config.hierarchyConfiguration.summaryRollupList != null
        && !config.hierarchyConfiguration.summaryRollupList.isEmpty()) {
        nodeMeasureType =
            config.hierarchyConfiguration.summaryRollupList[0].nodeMeasureType;
    }

    if (String.isBlank(nodeMeasureType)) {
        System.debug('No summary rollups are configured for this hierarchy.');
        return;
    }

    // Get summary rollup details using the retrieved node measure type.
    ConnectApi.FlexibleHierarchySummaryRollupDetailsRepresentation result =
        ConnectApi.FlexibleHierarchyConnect.getFlexibleHierarchySummaryRollupDetails(
            HIERARCHY_ID,
            nodeMeasureType,
            0 // Offset
        );

    System.debug('Metric Name: ' + result.metricName);
    System.debug('Record Count: ' +
        (result.records == null ? 0 : result.records.size()));
    System.debug('Pagination: ' + result.pagination);
}
```
