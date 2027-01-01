---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95deef6122d447a95a2d53f3b94696965d8f2a3dd4e149db3d49c7ce3dcc2bd8
title: Manage Model Properties with Apromore Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_visualize_example_model_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_visualize_example_model_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a3c38d859b34640070d006a61a22ae78a07c2786039d4a69931a826fdea4294
description: Follow a scenario that creates a governance property, assigns it to a process model and to a model element, and then reviews and removes property values in Apromore.
products:
  - Data 360
release: "264"
---
# Manage Model Properties with Apromore Example

Follow a scenario that creates a governance property, assigns it to a process model and to a model element, and then reviews and removes property values in Apromore.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d12527e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12527e61 ">To create, edit, and delete properties:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12527e61 ">Manage Properties</td>

          </tr>
        </tbody>
      </table>

In this scenario, you govern a purchasing process by tracking the maximum invoice amount that a task can approve. You create a Number property, assign it to a model element, and add a governance note to the model. For background on scopes, categories, and types, see [Model Properties](https://help.salesforce.com/s/articleView?id=data.pi_visualize_model_properties.htm&release=264.0.0&type=5 "Capture structured metadata and governance information about your process models in Apromore. Properties store details such as an account manager's name, a compliance status, or an approval amount, so that you can manage and govern your processes consistently.").

1. Create the property in the Properties manager page.
    1. From Portal, go to Settings, and then select **Properties manager**.
    2. Click **Add new**.
    3. In the Create property window, enter the name Maximum Invoice Amount, set the scope to **BPMN element**, set the category to **Governance**, and set the type to **Number**.
    4. Add a description, and then click **Save**.
2. Assign the property value to a model element.
    1. Open the process model in the BPMN Editor, and select the **Create Small Request for Quotation** task.
    2. Click **Properties**, and then go to the **Governance** tab.
    3. Click **Add property**, select Maximum Invoice Amount, and enter a value of 5,000.
    4. Click **Save**.
3. Add a governance note to the whole model.
    
    To document information that applies to the entire process rather than a single element, assign a property with the **BPMN model** scope.
    
    1. With no element selected, click **Properties**.
    2. On the **Metadata** or **Governance** tab, click **Add property** to include a property that isn't a default property.
    3. Enter the value, and then click **Save**.
4. Remove a property value that you no longer need.
    
    Hover over the property, and then click **X** to unassign it from the model. You can't remove a default property from a model.

The process model now records a maximum invoice amount of 5,000 on the Create Small Request for Quotation task, along with a model-level governance note. Reviewers can view these properties when the model is published.