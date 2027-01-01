---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a8693a5019c610558a1b2c405aadcf5fa3a758873035d9587b9004267a17c847
title: BatchResult Methods
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_batch_result_methods.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_batch_result_methods.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3751ede072c792023c166d4243399e8f945d09a0e13fdb024c25c36a46eb718
description: These are instance methods for BatchResult.
---
# BatchResult Methods

These are instance methods for BatchResult.

- **[getError()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_batch_result_get_error.htm)**  
    If an error occurred, returns a ConnectApi.ConnectApiException object providing the error code and description.
- **[getErrorMessage()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_batch_result_get_error_message.htm)**  
    Returns a String that contains an error message.
- **[getErrorTypeName()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_batch_result_get_error_type_name.htm)**  
    Returns a String that contains the name of the error type.
- **[getResult()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_batch_result_get_result.htm)**  
    Returns an object that contains the results of the batch operation. The object is typed according to the batch method. For example, if you call getMembershipBatch(), a successful call to BatchResult getResult() returns a ConnectApi.GroupMembership object.
- **[isSuccess()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_batch_result_is_success.htm)**  
    Returns a Boolean that is set to true if the batch operation was successful for this object, false otherwise.