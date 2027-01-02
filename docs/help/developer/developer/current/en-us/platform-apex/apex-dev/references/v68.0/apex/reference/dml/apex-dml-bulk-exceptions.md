---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ec0b8f28fdee1a2caed3dca25be47211466848f59fa5dc221473b3c2b71cca8
title: Bulk DML Exception Handling
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/reference/dml/apex-dml-bulk-exceptions.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dml-bulk-exceptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d60b4ffccc92e04a34f14cc3dc40a5c5d94269eee81082e229cb516dc021c2a
products:
  - Salesforce Platform
---

# Bulk DML Exception Handling

Exceptions that arise from a bulk DML call (including any recursive DML operations in triggers that are fired as a direct result of the call) are handled differently depending on where the original call came from:

- When errors occur because of a bulk DML call that originates directly from the Apex DML statements, or if the _allOrNone_ parameter of a Database DML method is set to `true`, the runtime engine follows the “all or nothing” rule: during a single operation, all records must be updated successfully or the entire operation rolls back to the point immediately preceding the DML statement. If the _allOrNone_ parameter of a Database DML method is set to `false` and a record fails, the remainder of the DML operation can still succeed. You must iterate through the returned results to identify which records succeeded or failed. If the _allOrNone_ parameter of a Database DML method is set to `false` and a before-trigger assigns an invalid value to a field, the partial set of valid records isn’t inserted.
- When errors occur because of a bulk DML call that originates from SOAP API with default settings, or if the _allOrNone_ parameter of a Database DML method was specified as `false`, the runtime engine attempts at least a partial save:


    1.  During the first attempt, the runtime engine processes all records. Any record that generates an error due to issues such as validation rules or unique index violations is set aside.
    2.  If there were errors during the first attempt, the runtime engine makes a second attempt that includes only those records that didn’t generate errors. All records that didn't generate an error during the first attempt are processed, and if any record generates an error (perhaps because of race conditions) it’s also set aside.
    3.  If there were additional errors during the second attempt, the runtime engine makes a third and final attempt that includes only those records that didn’t generate errors during the first and second attempts. If any record generates an error, the entire operation fails with the error message, “Too many batch retries in the presence of Apex triggers and partial failures.”
    **note:** -   During the second and third attempts, governor limits are reset to their original state before the first attempt. See [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/limits/apex-gov-limits.md).
    -   Apex triggers are fired for the first save attempt, and if errors are encountered for some records and subsequent attempts are made to save the subset of successful records, triggers are refired on this subset of records.
