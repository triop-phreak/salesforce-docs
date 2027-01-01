---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28217a3dc6c7f20cc5f2e2098cf483e21292a2edaa75d994fb7b0f8ebc7b2176
title: Share Data with Portability Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_share_data_portability_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_share_data_portability_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63d504a207c6842d97a123da3c9648f8e1b67087ade6fa5078d25a8ba95b8564
description: Fulfill customer requests to access their data. Create portability policies to compile relevant customer PII in various objects and fields. Or use the Portability API to compile the targeted PII for your customer programmatically. Use the Portability Log to view the history and status of customer requests.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Share Data with Portability Policies

Fulfill customer requests to access their data. Create portability policies to compile relevant customer PII in various objects and fields. Or use the Portability API to compile the targeted PII for your customer programmatically. Use the Portability Log to view the history and status of customer requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Privacy Center license.</td></tr></tbody></table>

Data privacy laws, such as the General Data Protection Regulation (GDPR), give individuals the right to confirm whether their personal data is processed by a data controller, as well as how and why their data is processed. These rights are collectively referred to as the right to access. Similarly, with the right to portability, individuals can request that the data controller share the processed data in a structured, commonly used, and machine-readable format.

You can address data subject access requests by running a portability policy from Privacy Center, or you can execute a Portability API call. Both options return a link to a file with the customer’s PII compiled.

Alternatively, use the Privacy Request object to manage data requests. Build triggers and flows to receive and execute requests, and then share the results of the request response with the data subject. Incorporate the Privacy Request object into your reports and dashboards to gain insight into the data subject access requests that your org receives. For more information, see [_Salesforce Developers_: PrivacyRequest](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_privacyrequest.htm).

- **[Portability Policy Considerations and Limitations](https://help.salesforce.com/s/articleView?id=xcloud.pc_portability_policy_limits.htm&release=264.0.0&type=5)**  
    When handling data subject access requests and creating and using portability policies, there are guidelines and limitations to consider.
- **[Create a Portability Policy](https://help.salesforce.com/s/articleView?id=xcloud.pc_create_portability_policy.htm&release=264.0.0&type=5)**  
    Use Portability policies to compile data from both default and custom objects linked to the Individual, Account, Contact, Lead, or User objects. You can select individual fields on these objects that contain the data subject’s PII for inclusion in the policy. The fields are then compiled into a file.
- **[Use Portability Policies to Execute a Data Subject Access Request](https://help.salesforce.com/s/articleView?id=xcloud.pc_execute_ds_access_request.htm&release=264.0.0&type=5)**  
    Execute data subject access requests from Privacy Center. Run portability policies to identify and compile relevant customer data.
- **[Monitor Data Subject Access Requests in the Portability Log](https://help.salesforce.com/s/articleView?id=xcloud.pc_monitor_ds_access_requests.htm&release=264.0.0&type=5)**  
    After you run a portability policy to address a data subject access request, monitor the status and results of your request.
- **[Use the Portability API to Execute a Data Subject Access Request](https://help.salesforce.com/s/articleView?id=xcloud.pc_API_execute_dsa_requests.htm&release=264.0.0&type=5)**  
    Instead of using Privacy Center to run a portability policy, you can collect PII for a data subject access request with the Portability API.