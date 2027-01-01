---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6be10b10f9ac53c4fe73b35ebce9759cab73dd00dcf700c2863b4755f6f403d
title: Complaint Resolution Priority
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_complaint_resolution_priority.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_complaint_resolution_priority.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a48488ccd6263a9db8a37e76c94dc9b4856a3543aaeaa9b96cebeb3a702bd572
description: Assign a resolution priority to complaints to help complaint intake officers process the most important ones first. Run a flow and an expression set when a complaint is created or updated to calculate its resolution priority. Use the expression set to define how a complaint’s resolution priority is calculated based on the complaint details.
products:
  - Public Sector
release: "264"
---
# Complaint Resolution Priority

Assign a resolution priority to complaints to help complaint intake officers process the most important ones first. Run a flow and an expression set when a complaint is created or updated to calculate its resolution priority. Use the expression set to define how a complaint’s resolution priority is calculated based on the complaint details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Public Sector includes these components to help you calculate a complaint’s resolution priority.

- Update Complaint Summary and Resolution Priority: A record-triggered flow that runs when a public complaint is created or updated.
- Calculate Complaint Resolution Score: Update Complaint Summary and Resolution Priority calls this subflow that determines the priority and completeness levels for the complaint.
- Calculate Public Complaint Score: A Business Rules Engine expression set template to create an expression set from. The subflow calls the expression set with the priority and completeness levels. The expression set calculates and returns a resolution priority on a 100-point scale.

Here’s how the flows and the expression set calculate the resolution priority for a complaint.

1. When a complaint is created or modified, the record-triggered flow calls the subflow to get the complaint’s resolution priority.
2. The subflow determines the priority and completeness levels for the complaint. The completeness is based on the availability of a description, supporting evidence, and information about the parties involved. The priority and completeness levels have one of these values: High, Medium, or Low.
3. The subflow sends the priority and completeness levels to the expression set.
4. The expression set looks up the priority and completeness levels in a decision matrix and gets the corresponding numerical values. You can map the levels to suitable numerical values in the range 1 to 10 in the decision matrix.
5. The expression set converts the input values to a 100-point scale by multiplying them by 10.
6. The expression set calculates the weighted sum of the priority and the completeness values and returns the result to the subflow. You can specify suitable weights for priority and completeness in a decision matrix. The sum of the weights must equal 1.
7. The record-triggered flow gets the resolution priority from the subflow and updates the Resolution Priority field on the complaint record with the value.

## Resolution Priority Calculation Example

​​Here’s some example data to illustrate how ‌a complaint’s resolution priority is calculated.

After the Calculate Complaint Resolution Score flow determines the priority and completeness levels, the levels are converted to numerical values for use in the expression set. Here are some sample numerical values for the priority and completeness levels.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><strong class="uicontrol">Parameter</strong></p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><strong class="uicontrol">Subparameter</strong></p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><strong class="uicontrol">Value</strong></p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Completeness</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Low</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">5</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Completeness</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Medium</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">8</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Completeness</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">High</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">10</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Priority</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Low</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">5</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Priority</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Medium</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">8</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Priority</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">High</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">10</p>
            </td>
          </tr>
        </tbody>
      </table>

Next, here are some sample weights to assign to priority and completeness in calculating the resolution priority.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><strong class="uicontrol">Parameter</strong></p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><strong class="uicontrol">Weight</strong></p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Completeness</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">0.5</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Priority</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">0.5</p>
            </td>
          </tr>
        </tbody>
      </table>

The resolution priority is calculated using this expression. Resolution Priority = (Priority Value \* 10) \* Priority Weight + (Completeness Value \* 10) \* Completeness Weight

Here’s some sample data that shows how a complaint’s resolution priority varies based on the priority of the complaint and the availability of details such as complaint description, evidence, and complaint participant information.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Complaint</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Priority</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Priority Level</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Priority Value</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Description</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Complaint Participants</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Custody Items (Evidence)</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Completeness Level</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Completeness Value</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Resolution Priority</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">PC-0000000004</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">High</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">High</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">10</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">✅</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">✅</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">✅</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">High</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">10</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">100</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">PC-0000000064</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Medium</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Medium</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">8</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">✅</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">✅</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">✅</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">High</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">10</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">90</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">PC-0000000256</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">None</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Low</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">5</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">✅</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">✅</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">❌</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Medium</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">8</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">65</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">PC-0000001024</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Medium</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Medium</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">8</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">✅</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">❌</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">❌</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Medium</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">8</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">80</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">PC-0000002048</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Low</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Low</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">5</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">❌</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">❌</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">❌</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Low</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">5</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">50</p>
            </td>
          </tr>
        </tbody>
      </table>

For instance, for PC-0000000064, the resolution priority is calculated using this expression.

Resolution priority = (8 \* 10) \* 0.5 + (10 \* 10) \* 0.5 = 90

Use the flow and the expression set as a reference to set up your own mechanism for determining resolution priority. For example, build an expression set that considers additional factors such as the type of the complaint and the availability of supporting documents or media. Or create your own schedule-triggered flow to assign a resolution priority to existing public complaints so that you can rank them for processing.

#### See Also

- [Expression Sets](https://help.salesforce.com/s/articleView?id=ind.expression_sets.htm&language=en_US)
- [Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.decision_matrices.htm&language=en_US)