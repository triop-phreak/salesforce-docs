---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2374546d3e3727c742f5bf8de311d7946b492f3c75b58dbda6a9cf4ed3cd996
title: Electronic Verification Scenarios
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_electronic_verification_scenarios.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_electronic_verification_scenarios.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 868565b318449f506424397c90697361c0f5257baf09223cf38dfcec7ffc8408
description: Explore the different scenarios that occur when your representative raises an electronic verification request. Also, understand the different scenarios of failure and their resolution.
products:
  - Life Sciences
release: "264"
---
# Electronic Verification Scenarios

Explore the different scenarios that occur when your representative raises an electronic verification request. Also, understand the different scenarios of failure and their resolution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

When your representative initiates an electronic verification request, an FHIR compliant RTBPC request is sent to the clearing house through MuleSoft. The clearing house sends an acknowledgment as soon as it receives the request. MuleSoft then updates the status of the care benefit verification request to Acknowledged.

The clearing house then connects with various payors and gets the FHIR compliant RTPBC response. This response includes the patient's coverage details such as coverage benefits, coverage benefit items, and coverage benefit item limits. When the clearing house sends the response back to Salesforce through MuleSoft, the status gets updated to Verified, and the relevant benefits summary gets updated with the coverage details.

## Different Scenarios for an Electronic Verification Request

Here are the different scenarios and statuses of care benefit verify request that an electronic verification request may go through.

       
| SCENARIO | Status | STATUS REASON | Resolution | Can Retry Electronic verification? | Can Retry Manual verification? | Can create a new Electronic request? | Can create a new manual request? |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A verification request is created but can't be sent to the clearing house. This can happen due to multiple reasons, such as MuleSoft or clearing house being unresponsive, or a network issue. | Error | Request could not be sent | Check network connection, connectivity with MuleSoft, or connectivity with clearing house. | Yes | Yes | No | No |
| MuleSoft rejects the application due to invalid credentials. | Error | Bad credential | Review your MuleSoft login credentials and ensure the username and password are correct. | Yes | Yes | No | No |
| The clearing house rejects the application due to invalid credentials. | Error | Bad credential | Review your clearing house login credentials and ensure the username and password are correct. | Yes | Yes | No | No |
| MuleSoft can't send the request to the clearing house because of the invalid request. | Error | Bad request input | Specify the correct values for the fields highlighted in response from the clearing house. | Yes | Yes | No | No |
| MuleSoft can't process the response from clearing house. | Error | Response could not be processed | Review all the coverage details, coverage detail items, coverage detail item limit, and care benefit verification requests records. | Yes | Yes | No | No |
| The clearing house can't process the request and rejects it. | Rejected | Clearing house rejected the request | Contact the clearing house to find out the reason for the rejection. | No | No | Yes | Yes |
| The clearing house can't send the response within 3 hours of sending the request. | Timed Out | Request timed out | Try contacting the clearing house to check whether the response didn't come from payors or there were connectivity issues. You can also customize the request time out in your org. | No | No | Yes | Yes |

#### See Also

- [Get Started with MuleSoft Direct for Life Sciences Cloud](https://developer.salesforce.com/docs/industries/lifesciences/guide/get-started.htm)