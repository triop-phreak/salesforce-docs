---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f39531f8b04b464c8379fadd9904310ccb57c20298991c1f7f01b50b116c9e8
title: RetrievalSummaryDataRefresh Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fschousehold/apex-class-fschousehold-retrievalsummarydatarefresh.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-class-fschousehold-retrievalsummarydatarefresh.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0d62ee7b1e4a2faf4b95d8e1e781cb12d0301666dc69b6713194bb139b47eb7
products:
  - Financial Services
---

# RetrievalSummaryDataRefresh Class

Use the callable RetrievalSummaryDataRefresh wrapper class to refresh retrieval summary definition associated rollups.

## Namespace

[fschousehold](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-namespace-fschousehold.md)

## Example

Refresh rollups that're associated with a retrieval summary definition.

-   Invoke sync.

    
    ```apex
    Map<String, Object> args = new Map<String, Object>();
    Map<String, String> input = new Map<String, String>();
    Map<String, Object> output = new Map<String, Object>();
    input.put('AccountId', '001SG00000iDsGQYA0');
    input.put('RetrievalSummaryDefinitionDeveloperName', 'HouseholdAPIForWealthManagement');
    args.put('input', input);
    args.put('output', output);
    fschousehold.RetrievalSummaryDataRefresh dataRefreshWrapper = new fschousehold.RetrievalSummaryDataRefresh();
    dataRefreshWrapper.call('refreshRetrievalSummaryData', args);
    System.debug(output);
    ```

-   Get the last refresh details of the record rollups.

    
    ```apex
    Map<String, Object> args = new Map<String, Object>();
    Map<String, String> input = new Map<String, String>();
    Map<String, Object> output = new Map<String, Object>();
    input.put('AccountId', '001SG00000iDsGQYA0');
    input.put('RetrievalSummaryDefinitionDeveloperName', 'HouseholdAPIForWealthManagement');
    args.put('input', input);
    args.put('output', output);
    fschousehold.RetrievalSummaryDataRefresh dataRefreshWrapper = new fschousehold.RetrievalSummaryDataRefresh();
    dataRefreshWrapper.call(‘fetchLastRefreshDetails’, args);
    System.debug(output);
    ```


-   **[RetrievalSummaryDataRefresh Methods](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fschousehold-retrievalsummarydatarefresh-methods.md)**  


    RetrievalSummaryDataRefresh is a callable class. Its only method is call.


