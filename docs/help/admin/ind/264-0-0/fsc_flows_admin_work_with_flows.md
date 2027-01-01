---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a1833a9d62c38f9e2966b535c92b2222ff000b10fb417adc8e199a31f8b6a80
title: Create and Manage Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flows_admin_work_with_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_work_with_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: edacec8de0ebe73fa81846dae4799561576bcfebbc1c61af318f1db904842e81
description: You can customize the provided flows to meet your needs and add quick actions.
products:
  - Financial Services
release: "264"
---
# Create and Manage Flows

You can customize the provided flows to meet your needs and add quick actions.

- **[Provided Flows for Common Service Requests in Retail Banking and Insurance](https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_familiarize_with_flows.htm&release=264.0.0&type=5)**  
    Several flows for common service requests in retail banking and insurance are included with the Lightning Flow for Financial Services Cloud package.
- **[Customize a Prepackaged Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_create_flows.htm&release=264.0.0&type=5)**  
    The flows in the package are installed as standard flow templates. You can clone a template and customize it to suit your business processes.
- **[Create a Quick Action for a Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_create_quick_actions.htm&release=264.0.0&type=5)**  
    Give users easy access to a flow by creating a quick action. When you add the quick action to the Person Account page layout, users can launch the flow from person account record pages.
- **[Add Quick Actions to the Person Account Page Layout](https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_add_quick_actions.htm&release=264.0.0&type=5)**  
    Add the quick actions to the Person Account page layout so that they appear in the action menu on the highlights panel on Person Account record pages.
- **[View a Flow’s Output](https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_view_case_gateway_requests.htm&release=264.0.0&type=5)**  
    A flow’s output is a case record and a JSON string. The JSON string contains the key pieces of information that are provided during the execution of the flow. If you have an integrated back-end system, you can use the JSON string to record the collected information into your back-end system. To view a flow’s JSON output in Lightning Experience, create a report.
- **[Restrict File Types to Upload in a Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_restrict_file_types.htm&release=264.0.0&type=5)**  
    Files uploaded during a flow are attached to the case record that the flow creates. By default, all file types can be uploaded. You can choose which file types you want to allow.
- **[Set an Approval Limit for Disputed Transactions](https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_set_approval_limit.htm&release=264.0.0&type=5)**  
    For disputed transactions, you can set an approval limit for service reps. If a disputed transaction amount is within the approval limit, the Dispute Transactions flow marks the resulting case as Closed. Otherwise, the case status is marked as New.
- **[Add Documents to the Send Documents Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_add_documents.htm&release=264.0.0&type=5)**  
    The Send Documents flow has a list of a few commonly used documents. You can add more documents to the list.
- **[Considerations for Working with Flows](https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_considerations.htm&release=264.0.0&type=5)**  
    Review these points to understand how the provided flows work.