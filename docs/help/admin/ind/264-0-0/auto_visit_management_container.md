---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6a917e97781c8ab65585373bee1544359f818fb3f997ec1fde44d88d624fc88
title: Evaluate Dealer Performance with Visits and Assessments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_visit_management_container.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_visit_management_container.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57f8978e64beb59f8909e08a6a66529dcbbbabb31189fc2027ea7a05c99b1750
description: Plan periodic visits to your dealers and partners to increase collaboration and manage compliance. Use Visit Management capabilities to help territory and district managers in your company perform visits at dealer locations.
products:
  - Automotive
release: "264"
---
# Evaluate Dealer Performance with Visits and Assessments

Plan periodic visits to your dealers and partners to increase collaboration and manage compliance. Use Visit Management capabilities to help territory and district managers in your company perform visits at dealer locations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

With periodic visits, sales managers can monitor dealer performance, organize periodic check-ins, conduct trainings, upsell and cross-sell products, and follow up on brand promotion campaigns and customer feedback. You can use action plan templates to create lists of common tasks and metrics across multiple visits.

Watch this video to understand the capabilities of Partner Visit Management in Automotive Cloud.

If you aren’t able to watch the view in full screen, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/resources-global/_corporate/images/play_btn.png)Foundations of Partner Visit Management in Automotive Cloud](https://salesforce.vidyard.com/watch/FbmbdrWfz2aqhrUyxu1Qci).

Watch this video to see how sales managers and field officers set up and complete visits.

If you aren’t able to watch the view in full screen, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/resources-global/_corporate/images/play_btn.png)Manage Partner Visits in Automotive Cloud](https://salesforce.vidyard.com/watch/N3UwX12GGTPZLe2SwfTMof).

The district managers and evaluation officers on the ground can use their mobile devices to complete tasks and to capture critical dealer-performance metrics that help grow your business. The Partner Visits mobile app provides a comprehensive view of the list of visits for each day, the list of tasks and metrics for each visit, and an embedded map to help officers to easily navigate to dealer locations. After a visit is complete, you can compare the expected and the actual values for the defined key performance indicators and then take necessary actions.

- **[High-Level Workflow for Visit Management in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_visits_data_model.htm&release=264.0.0&type=5)**  
    Review the high-level procedure to set up and manage visits in Automotive Cloud.
- **[Create Tasks for Dealer Visits](https://help.salesforce.com/s/articleView?id=ind.auto_create_a_visit_task.htm&release=264.0.0&type=5)**  
    Create tasks for district managers and evaluation officers to perform during dealer visits. For example, the officer can check on the ongoing promotions at the dealer showrooms, discuss monthly targets or incentives with the dealer representatives, and upsell spare parts or accessories. The information and metrics collected by evaluation officers during these tasks provide helpful insights into dealer performance. Sales managers can define their own tasks and associate their own assessment indicators with the tasks to capture key business and performance metrics.
- **[Assess Dealer Visits with Metrics](https://help.salesforce.com/s/articleView?id=ind.auto_assessment_indicators.htm&release=264.0.0&type=5)**  
    Sales managers can relate Assessment Indicator Definition records to visit tasks to measure a dealer’s performance or compliance. Each task performed during a visit can be assessed based on different parameters or metrics. For example, a sales manager can create a numeric assessment indicator, Number of Vehicle Repairs, to count the number of vehicle repair jobs completed by a service dealer in the previous month. Or, the manager can create a date-time indicator, to capture the last date that the dealer participated in a product knowledge training.
- **[Add Context for Tasks Performed During Dealer Visits](https://help.salesforce.com/s/articleView?id=ind.auto_dealer_visit_task_context.htm&release=264.0.0&type=5)**  
    Make dealer visits more meaningful by relating other Salesforce records with the tasks that evaluation officers perform during a visit. Sales managers can use Generic Visit Task Context records to relate a task with a specific context, such as the dealer’s Account record, a Sales Agreement record, or even an Asset Warranty record. For example, you can create a task for checking the promotion banners at a dealer showroom and relate the relevant Promotion record as the task context.
- **[Create Dealer Visit Key Performance Indicators](https://help.salesforce.com/s/articleView?id=ind.auto_create_visit_kpi.htm&release=264.0.0&type=5)**  
    Create Generic Visit Key Performance Indicator records to relate an assessment indicator definition to a visit task context. For example, a visit task, Quarterly Product Recalls, can be related to an assessment indicator definition, Number of Damaged Spare Parts. The sales manager can estimate an expected value based on the average number of damaged spare parts reported by dealers over the past few years per visit. During the visit, the district manager or evaluation officer can check with the dealer and capture the actual value based on how many damaged spare parts exist in a showroom. The sales manager can then find the information for both expected and actual values on the Generic Visit Key Performance Indicator record.
- **[Create an Action Plan Template for Dealer Visits](https://help.salesforce.com/s/articleView?id=ind.auto_action_plan_template.htm&release=264.0.0&type=5)**  
    Sales managers can create action plan templates to capture frequently performed tasks and to specify mandatory tasks. When you add tasks, the assessment indicator definitions related to a task are automatically added to the template. The template acts as a reusable framework because you can relate a template with multiple Visit records. For example, create an action plan template for quarterly front-office check-ins and add typical tasks, such as conducting a survey, upselling new vehicle accessories, and assessing ongoing promotions.
- **[Create a Dealer Visit](https://help.salesforce.com/s/articleView?id=ind.auto_create_dealer_visits.htm&release=264.0.0&type=5)**  
    Create a visit and assign an evaluation officer or district manager to the intended visit location, such as a dealer showroom, an office, or a warehouse. Provide an expected date and time for the visit and additional instructions if necessary.
- **[Determine the Tasks to Perform During a Dealer Visit](https://help.salesforce.com/s/articleView?id=ind.auto_action_plan_visit.htm&release=264.0.0&type=5)**  
    Relate an action plan to a visit to connect an action plan template with the visit. An action plan template contains the tasks and the task's related assessment indicators. When an action plan template is related to a Visit record, the tasks and the related indicators within the template are automatically related to the visit.
- **[Visit Dealers and Perform Tasks On the Go](https://help.salesforce.com/s/articleView?id=ind.auto_visits_mobile_perform.htm&release=264.0.0&type=5)**  
    As an evaluation officer or district sales manager, you’re always on the go and your mobile is the only device you carry. You’re expected to complete multiple visits each day, each with its own set of audit tasks and assessment criteria. Launch the Partner Visits app on your mobile device to check the list of visits for the day. When at a location, you can check the dealer’s details and start the assigned tasks for the visit.