---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99ba7c5c3f3b1ff6bd615d43049fedd1f223ea3dd6731356283d01bd9cc20760
title: Configure Flow Intake Forms to Prefill Context Attribute Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_configure_intake_forms_to_prefill_context_attribute_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_configure_intake_forms_to_prefill_context_attribute_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e866e5102e93f9a0fa5b9292649ce676cead8e2118c577d12e1a5a7de966aa5
description: Show existing context attribute values when requestors update their service catalog requests. Configure the intake form flow to retrieve and prefill the values.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Flow Intake Forms to Prefill Context Attribute Values

Show existing context attribute values when requestors update their service catalog requests. Configure the intake form flow to retrieve and prefill the values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.uc_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Unified Catalog and learn how to assign them based on user roles.">Unified Catalog Editions and Permissions.</a></td></tr></tbody></table>

Context attributes are variables based on supported Apex classes that you add to an intake form. When authorized users modify their requests by changing the intake form values, the **Get Service Process Details** action returns existing context attribute values in a nested structure.

Configure the update branch of the flow to use the returned values as defaults for the corresponding screen components. An attribute on the top-level node is a single value, so reference the action output directly. A child node is a collection, so use a loop and an assignment to store the attribute value in a flow variable.

1. In Flow Builder, open the intake form flow that supports updates.
2. Create a variable for each child-node attribute that you want to prefill. Use the same data type as the context attribute.
    
    To store the `AccountNode_Name` text attribute, create a Text variable named `Output_Ctx_AccountName`.
3. In the update branch, after the **Get Service Process Details** action, add a Loop element for the child-node collection.
    
    Select `ContextAttributes.ctx_caseNode.ctx_AccountNode` as the collection variable. The resource names correspond to the Apex-defined variables for the context definition.
4. If the context definition contains additional child-node levels, add a nested loop for each level.
5. In each loop, add an Assignment element that stores the context attribute from the current loop item in the corresponding flow variable.
    
    Set `Output_Ctx_AccountName` to the `AccountNode_Name` value from the current AccountNode item.
6. In the Screen element, set the default value for each context attribute component.
    1. For a top-level node attribute, select the corresponding output from the **Get Service Process Details** action.
        
        For example, use `GetSvcProcessDetails.contextAttributes.ctx_caseNode.caseNode_Subject` for the Subject component.
    2. For a child-node attribute, select the flow variable that you assigned in the loop.
        
        For example, use `Output_Ctx_AccountName` for the Account Name component.
7. In the existing **Action Detail** element, turn on **Context Attributes**, and then select the root context definition variable.
    
    Generated intake forms include the **Action Detail** element by default. The flow uses the same element for create and update scenarios.
8. Save and activate the flow.

When a requestor opens the intake form to update a service catalog request, the form shows the existing context attribute values. The **Action Detail** element includes the updated values with the request.