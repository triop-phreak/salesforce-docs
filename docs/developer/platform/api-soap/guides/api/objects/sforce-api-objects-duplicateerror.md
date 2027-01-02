---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89c1b90307464183a3d85b578d15f5b0d2fdb14829c50c61ac0fc9d12eabcef0
title: DuplicateError
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/objects/sforce-api-objects-duplicateerror.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-objects-duplicateerror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c5161047088fc72325fe49e95243f7b9be8ae1c5288a160b519ab662edc961b
products:
  - Salesforce Platform
---

# DuplicateError

Contains information about an error that occurred when an attempt was made to save a duplicate record. Use if your organization has set up duplicate rules, which are part of the Duplicate Management feature.

## Fields

### `duplicateResult`

**Type:** [DuplicateResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-objects-duplicateresult.md)

**Description:** The details of a duplicate rule and duplicate records found by the duplicate rule.

### `fields`

**Type:** string[]

**Description:** Array of one or more field names. Identifies which fields in the object, if any, affected the error condition.

### `message`

**Type:** string

**Description:** Error message text.

### `statusCode`

**Type:** [StatusCode](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

**Description:** A code that characterizes the error. The full list of status codes is available in the WSDL file for your organization (see [Generating the WSDL File for Your Organization](https://developer.salesforce.com/docs/platform/api/quickstart/sforce-api-quickstart-steps-generate-wsdl.md)).

## Usage

DuplicateError and its constituent objects are available to organizations that use duplicate rules.

DuplicateError is a data type of Error.

To process duplicates, loop through all the Error objects in the `errors` field on SaveResult. An Error object with a data type of DuplicateError contains information about an error that occurred when an attempt was made to save a duplicate record. To access information about the duplicates, use the `duplicateResult` field.

## Java Sample

Here’s a sample that shows how to see if there are any errors on the saveResult with a data type of DuplicateError. If so, duplicates were detected. See [DuplicateResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-objects-duplicateresult.md#duplicateresult) for a full code sample that shows how to block users from entering duplicate leads and display an alert and a list of duplicates.



```class
if (!saveResult.isSuccess()) {
    for (Error e : saveResult.getErrors()) {
        if (e instanceof DuplicateError) {
            System.out.println("Duplicate(s) Detected for lead with ID: " + leads[i].getId());
            System.out.println("ERROR MESSAGE: " + e.getMessage());
            System.out.println("STATUS CODE: " + e.getStatusCode());
            DuplicateResult dupeResult = ((DuplicateError)e).getDuplicateResult();
            System.out.println("Found the following duplicates...");
            for (MatchResult m : dupeResult.getMatchResults()) {
                if (m.isSuccess()) {
                    System.out.println("The match rule that was triggered was " + m.getRule());
                    for (MatchRecord mr : m.getMatchRecords()) {
                        System.out.println("Your record matched " + mr.getRecord().getId() + " of type "
                            + mr.getRecord().getType());
                        System.out.println("The match confidence is " + mr.getMatchConfidence());
                    }
                }
            }
        }
    }
}
```
