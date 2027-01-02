---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d259ede77d524875f7da054ec146046dfaea3b3605db57c6b3fe23d7a104ee2b
title: bulkUpdateClauseVersions(bulkUpdateInputs)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-connectapi/industriescompliance/apex-connectapi-industriescompliance-bulkupdateclauseversions.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-industriescompliance-bulkupdateclauseversions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84250ff004fa276b8df053012c8eb926e59dab6336a1eceea9fe8839d5c2dbd4
products:
  - Industry Solutions
---

# `bulkUpdateClauseVersions(bulkUpdateInputs)`

Asynchronously bulk update the status of all clause versions for the specified regulation version or policy version.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.ComplianceBulkUpdateResponse bulkUpdateClauseVersions(ConnectApi.ComplianceBulkUpdateInput bulkUpdateInputs)`


## Parameters

- _bulkUpdateInputs_

  - : Type: [ConnectApi.ComplianceBulkUpdateInput](https://developer.salesforce.com/docs/industries/industries-common-dev/input-classes/apex-connectapi-input-compliance-bulk-update.md)

    Details to bulk update the clause version records.

## Return Value

Type: [ConnectApi.ComplianceBulkUpdateResponse](https://developer.salesforce.com/docs/industries/industries-common-dev/output-classes/apex-connectapi-output-compliance-bulk-update-response.md)

## Usage

To use this method, you must have either Compliance Admin or Compliance User permission set license.

## Example



```apex

public class BulkUpdateClauseVersions {

    public void bulkUpdate() {

        ConnectApi.ComplianceBulkUpdateInput input = new ConnectApi.ComplianceBulkUpdateInput();
        input.targetStatus = ConnectApi.BulkUpdateTargetStatusEnum.Published;
        input.recordId = '1EiSG0000000PzJ0AU';

        // Call API
        ConnectApi.ComplianceBulkUpdateResponse response = ConnectApi.IndustriesCompliance.bulkUpdateClauseVersions(input);
        System.debug('Response**********' + response);
    }
}

// Execute the method
BulkUpdateClauseVersions bulkUpdates = new BulkUpdateClauseVersions();
bulkUpdates.bulkUpdate();
```
