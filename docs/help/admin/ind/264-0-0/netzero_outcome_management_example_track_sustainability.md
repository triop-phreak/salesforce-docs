---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b256096d3b2ed44658912729a04f15541a48b29f9893801f86da77b6d38fc86
title: "Example: Track Sustainability Initiatives and Measure Performance"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_outcome_management_example_track_sustainability.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_outcome_management_example_track_sustainability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04f2fc1ca04466d620ba011cab77950fa3daeec8520b677e4a64e14e4c0633f6
description: Learn how Net Zero Cloud can use Program Management and Outcome Management to create sustainability programs, add initiatives to the program, assign them to emission sources (or assets), and capture targets and results to track progress and drive emissions reduction.
products:
  - Net Zero
release: "264"
---
# Example: Track Sustainability Initiatives and Measure Performance

Learn how Net Zero Cloud can use Program Management and Outcome Management to create sustainability programs, add initiatives to the program, assign them to emission sources (or assets), and capture targets and results to track progress and drive emissions reduction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions&nbsp;with the <span>Net Zero Cloud</span> Growth license</td></tr></tbody></table>

Before you follow along, review the overall work flow for this example.

![Create sustainability programs, add projects to the program, and assign them to emission sources to drive emissions reduction](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_om_programs_workflow.png)

Company A wants to improve the energy efficiency of their commercial buildings or data centers in order to reduce their scope 2 emissions. Complete these steps to recreate this example in your org.

1. Create a sustainability program.
    
    Program Name: Energy Efficiency Program
    
    Category: Environmental, Social, and Governance (ESG)
2. Enroll buildings as emissions sources for the Energy Efficiency Program.
    
    Program Enrollment Name: Cirrus Tower SF
    
    - Stationary Asset Environmental Source: Cirrus Tower SF
    
    Program Enrollment Name: Cirrus Tower Bangalore
    
    - Stationary Asset Environmental Source: Cirrus Tower Bangalore
3. Create a program initiative. As part of the energy efficiency program, company A wants to work on various initiatives, such as installing solar panels in their buildings.
    
    - Program Initiative Name: Solar Installation Initiative
    - Type: Environmental
    - Program: Energy Efficiency Program
4. Enroll emissions sources in the program initiatives.
    
    - Program Initiative Enrollment Name: Cirrus Tower SF
    - Program Initiative Enrollment Name: Cirrus Tower Bangalore
5. Create a unit of measure.
    
    Unit of Measure Name: Emissions reduction in tCO2e
    
    - Unit Code: tCO2e
    - Type: Integer
6. Create an indicator definition.
    
    - Indicator Definition Name: Scope 2 Reduction at Commercial Building
    - Unit of Measure: Emissions reduction in tCO2e
7. Create an indicator assignment for the program initiative enrollment to measure the performance of installing solar panels at Cirrus Tower SF. Indicators can be created for program, program initiative, or program initiative enrollments.
    
    Indicator Assignment Name: Measure emissions reduction via solar installation at Cirrus Tower SF
    
    - Program Initiative Enrollment=Cirrus Tower SF
    - Intended Direction: Decrease
    - Indicator Assignment Type: Program Initiative Enrollment
    - Indicator Definition: Scope 2 Reduction at Commercial Building
8. To set targets to measure performance, create an indicator performance period. Company A sets the baseline and targets for multiple time periods and captures results against them.
    
    Indicator Performance Period Name: Performance of solar installation at Cirrus Tower SF for 2022
    
    - Indicator Assignment: Measure emissions reduction via installation install at Cirrus Tower SF
    - Time Period: FY 2022
    - Target Value: 500 (tCO2e)
    - Baseline Value: 3000 (tCO2e)
    
    Indicator Performance Period Name: Performance for Energy Efficiency program for 2023
    
    - Indicator Assignment: Measure emissions reduction via solar installation at Cirrus Tower SF
    - Time Period: FY 2023
    - Target Value: 200 (tCO2e)
    - Baseline Value: 3000 (tCO2e)
9. To capture results against the targets for 2022, create indicator results.
    
    - Indicator Result: IR-000000006
    - Indicator Performance Period: Performance of solar installation at Cirrus Tower SF for 2022
    - Result Value: 1500 (tCO2e)
10. Create action plan templates.
    
    - Action Plan Template: ESG program template
    - Action Plan Type: Industries
    - Target Object: Program
11. Create an action plan.
    
    - Action Plan: ESG Program action plan
    - Start Date: 9/1/2023
    - Action Plan Template: ESG program template
    - Target Record: Energy Efficiency Program
12. Track your actions by creating action plan tasks.
    
    Task Name: Track monthly cost
    
    - Related To: Energy Efficiency Program
    - Status: Not Started
    - Priority: High
    
    Task Name: Track monthly initiative work
    
    - Related To: Energy Efficiency Program
    - Status: Not Started
    - Priority: High
    
    ![List of upcoming and overdue actions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_om_action_list.png)