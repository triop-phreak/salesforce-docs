---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54b3920821774ceabbb073e75c125ffc93da48b98033ef202b2f67ea1f521ea8
title: getFlexibleHierarchyConfig(hierarchyId, context)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/methods/apex-connectapi-flexiblehierarchyconnect-getflexiblehierarchyconfig-1.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-flexiblehierarchyconnect-getflexiblehierarchyconfig-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a83018b56e9057ee7a11b2f41a64ad5215116314a9b5462e97ff7e3c3a06edec
products:
  - Financial Services
---

# `getFlexibleHierarchyConfig(hierarchyId, context)`

Get the configuration of a flexible hierarchy, including the objects and their display fields, relationships, and summary rollups.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.FlexibleHierarchyConfigRepresentation getFlexibleHierarchyConfig(String hierarchyId, String context)`



## Parameters



- _hierarchyId_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      ID of the flexible hierarchy.

- _context_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      Viewer context that determines which display fields are returned. Valid values are: `graph` and `grid`. The default value is `graph`. Specify null to use the default value.

## Return Value

Type: [`ConnectApi.FlexibleHierarchyConfigRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/output-classes/apex-connectapi-output-flexible-hierarchy-config.md)

## Example


```nolang
public static void sample_getFlexibleHierarchyConfig() {
    ConnectApi.FlexibleHierarchyConfigRepresentation result =
        ConnectApi.FlexibleHierarchyConnect.getFlexibleHierarchyConfig(
            HIERARCHY_ID,
            'graph' // Context: graph | grid
        );

    ConnectApi.FlexibleHierarchyConfigurationOutputRepresentation config =
        result.hierarchyConfiguration;

    System.debug('Configuration ID: ' + config.id);
    System.debug('Configuration Name: ' + config.name);
    System.debug('Viewer Context: ' + config.viewerContext);
    System.debug('Is Active: ' + config.isActive);
    System.debug('Entity Display Fields: ' + config.entityDisplayFields);
    System.debug('Relationship List: ' + config.relationshipList);

    if (config.summaryRollupList != null) {
        for (ConnectApi.FlexibleHierarchyConfigurationSummaryRollupRepresentation rollup
                : config.summaryRollupList) {
            System.debug(
                'Rollup Metric Name: ' + rollup.metricName +
                ', Node Measure Type: ' + rollup.nodeMeasureType +
                ', Is Primary Metric: ' + rollup.isPrimaryMetric
            );
        }
    }
}
```
