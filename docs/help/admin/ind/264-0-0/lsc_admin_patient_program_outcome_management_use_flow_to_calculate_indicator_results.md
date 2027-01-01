---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 999803d8b1ff5f019252f53c5304ab379b96a31efc553dd82190fa311a2263bc
title: Indicator Result Calculation Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_patient_program_outcome_management_use_flow_to_calculate_indicator_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_patient_program_outcome_management_use_flow_to_calculate_indicator_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0c6a0db5977acaf8746a7780496404ed4ef3aa9fe8932fa4454224d73b8b003
description: Use Patient Program Outcome Management to measure outcomes at the care program level. To have consistent and real-time results, program leads can create a flow to calculate indicator results.
products:
  - Life Sciences
release: "264"
---
# Indicator Result Calculation Flow

Use Patient Program Outcome Management to measure outcomes at the care program level. To have consistent and real-time results, program leads can create a flow to calculate indicator results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

The Patient Program Outcome Management data model supports manual and automatic calculation of indicator results. Program leads can create a flow of the Indicator Results Process type that automatically creates the indicator results and populates the final score in the Result Value field on the Indicator Result object.

Let’s look at an example where Charles Green is a care program enrollee who is enrolled in a Diabetes Management care program. To calculate the indicator results, the admin first defines outcomes such as Improve Quality of Life and Improve Patient Engagement, and link these outcomes with the Diabetes Management care program on the Outcome Activity object.

Next, the admin defines Improve Quality of Life via Assessments in an indicator definition record. In the Indicator Assignment record, the admin can link this indicator definition with care program or outcomes. Calculate an indicator result at a care program or at an outcome level depending on the value selected in the Indicator Assignment Type field on the Indicator Assignment object. Also, define the start and end dates on the Time Period object. Create an indicator performance period record to link an indicator assignment and period.

Lastly, based on your business needs, create a flow of the Indicator Result Flow process type and build a logic to calculate the indicator result for a given period. To calculate the indicator result, the flow collates the response value score for each assessment question response.

When you use this flow, keep these considerations in mind.

- If you’re creating a custom flow, to show the Calculate Indicator Results button on indicator performance periods, use the Indicator Result Flow process type. The button appears only if the linked flow is active. Click the button on an indicator performance period to run the flow that’s on the associated indicator definition.
- To calculate results when a user doesn’t have access to all the records that are used to calculate the results, run the flow in system context to get accurate results.
- In Setup, add the Flow API Name field to the flow list view so that users without the Manage Flow app permission can copy the flow API name and run the flow.

#### See Also

- [_Salesforce Help_: Build a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&type=5&language=en_US)