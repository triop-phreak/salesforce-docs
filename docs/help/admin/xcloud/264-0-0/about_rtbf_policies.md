---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2c45aa74c48ad075c324f0f80c80c9a1d98746b678269b56e3b65b461083b03
title: Delete Data with Right to Be Forgotten Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/about_rtbf_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.about_rtbf_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f82375874a1e39d722abf0033ca854496d1173515468dc1ba24a5084a943da04
description: For data subjects who want their data to be erased or masked, create Right to Be Forgotten (RTBF) policies to run on individual customer records. Create policies that capture the objects you want to delete or make anonymous, then manually run the policy on a specific record at any time.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Delete Data with Right to Be Forgotten Policies

For data subjects who want their data to be erased or masked, create Right to Be Forgotten (RTBF) policies to run on individual customer records. Create policies that capture the objects you want to delete or make anonymous, then manually run the policy on a specific record at any time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

RTBF policies are created at the object level to ensure that all customer data is removed. Each policy can include a parent object and multiple child objects, with the option to cascade down four levels in the child object hierarchy. Your policy transforms all records in the parent object and any included child objects. Child objects are processed before the parent object.

RTBF policies work jointly with RTBF requests. When a customer asks to have their data deleted or masked, you create an RTBF request based on a record ID for that customer. Then you assign a policy to the RTBF request and execute the request.

RTBF policies and RTBF requests require matching record types. For example, if the user record targeted in the RTBF request is a Contact ID, create a policy with Contact as the parent object. Use Individual as the parent object to capture all personally identifiable information (PII) that rolls up to the Individual object. If your organization has PII data spread across multiple unrelated top-level objects, create multiple RTBF policies to capture and process all PII data.

When you run an RTBF policy, it enters the same job queue as Data Management policies and runs when any earlier scheduled policies finish running.

- **[Create Right to Be Forgotten Policies](https://help.salesforce.com/s/articleView?id=xcloud.create_rtbf_policies.htm&release=264.0.0&type=5)**  
    Honor individual customer requests to remove or mask sensitive data by creating Right to Be Forgotten policies.
- **[Publish and Manage a Right to Be Forgotten Policy](https://help.salesforce.com/s/articleView?id=xcloud.manage_rtbf_policies.htm&release=264.0.0&type=5)**  
    To assign a policy to a Right to Be Forgotten (RTBF) request, publish the policy. You can also edit, deactivate, or delete a policy.
- **[Create and Run a Right to Be Forgotten Request](https://help.salesforce.com/s/articleView?id=xcloud.create_rtbf_request.htm&release=264.0.0&type=5)**  
    Create a request record and assign a policy to run on Right to Be Forgotten (RTBF) requests from your customers.