---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2b075ce44a1da2efadac47d69e3fedb40b85f185d9ba4e6c8a958243fdf2aca
title: Building Enablement Measures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_measures_create_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_measures_create_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d302c8daaa03e55084b209d57965e03d30939cfb0e361a3c11a3d60c56022bed
description: Enablement measures specify the job-related activity that correspond to outcomes and milestones in Enablement programs. A measure identifies the source object, related objects, fields, field values, and logic that you want to associate with a particular activity you want to track. Measures and programs are separate objects in Salesforce so that you can define a measure one time and then reuse it across multiple programs or use it multiple times in one program. To help you get started, some prebuilt measures are available, or you can create measures from scratch.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Building Enablement Measures

Enablement measures specify the job-related activity that correspond to outcomes and milestones in Enablement programs. A measure identifies the source object, related objects, fields, field values, and logic that you want to associate with a particular activity you want to track. Measures and programs are separate objects in Salesforce so that you can define a measure one time and then reuse it across multiple programs or use it multiple times in one program. To help you get started, some prebuilt measures are available, or you can create measures from scratch.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong>, Editions for an additional cost</td></tr></tbody></table>

- **[Prebuilt Enablement Measures](https://help.salesforce.com/s/articleView?id=sales.enablement_measures_overview.htm&release=264.0.0&type=5)**  
    To help you get started with Enablement measures, some prebuilt measures are available and define criteria for completing some typical outcomes and milestones. Review the use cases, criteria, and applicable prerequisites for each prebuilt measure. Some prebuilt measures are available to start using right away, but others require extra setup, including measures that use Einstein Conversation Insights (ECI). In Program Builder, templates for programs that sales users take in Lightning Experience reference prebuilt measures.
- **[Considerations for Creating and Editing Measures](https://help.salesforce.com/s/articleView?id=sales.enablement_measures_considerations.htm&release=264.0.0&type=5)**  
    Work with your business operations expert and other Enablement team members to carefully identify the objects and fields you want to use for tracking job-related activity. Before you start creating or editing measures, review how you can safely modify prebuilt measures or measures that are already used in published programs. See how you can preview measures, handle invalid measures, and create more elaborate measures using related and custom objects.
- **[Guidelines for Creating Einstein Conversation Insights Measures for Conversation-Based Goals](https://help.salesforce.com/s/articleView?id=sales.enablement_measures_eci_guidelines.htm&release=264.0.0&type=5)**  
    To add conversation-based goals to your Enablement programs using voice and video calls recorded with Einstein Conversation Insights (ECI), create a measure that uses ECI objects. Learn guidelines for building successful ECI measures, such as which parameters are required. Also, get ideas for incorporating ECI Call Insights into your programs, such as counting key phrases that call owners mention during their customer calls.
- **[Create and Activate Enablement Measures](https://help.salesforce.com/s/articleView?id=sales.enablement_measures_create.htm&release=264.0.0&type=5)**  
    Create measures that align with your company’s processes for tracking job-related activities. Specify the criteria for the object and fields that satisfy the activity you want to measure for Enablement program outcomes and milestones. Activate measures you create so that they’re available for use in programs.
- **[Clone Enablement Measures](https://help.salesforce.com/s/articleView?id=sales.enablement_clone_measure.htm&release=264.0.0&type=5)**  
    Add measures quickly by cloning measures that are already created and modifying the cloned measures. Cloning measures is recommended for modifying prebuilt measures that come with the Enablement add-on license. You can clone valid measures from the Enablement Measures page regardless of the measure’s status. The cloned measures retain all details from the original measures.
- **[Enablement Measures Examples](https://help.salesforce.com/s/articleView?id=sales.enablement_measures_examples.htm&release=264.0.0&type=5)**  
    Find inspiration for creating Enablement measures that track job-related activity for your Enablement program outcomes and milestones. For some examples, a Salesforce admin must set up other features or create custom objects, fields, or picklists. Some examples offer There can be multiple ways to track the same behavior or goal, so you can consider multiple options. To further refine the specific activity that a measure tracks, combine field filters from multiple examples
- **[Resolving Access to Enablement Measures Objects and Fields](https://help.salesforce.com/s/articleView?id=sales.enablement_measures_access.htm&release=264.0.0&type=5)**  
    Sometimes Enablement admins can’t access objects, fields, or fields values when creating or editing measures. This scenario can happen when profiles, permission sets, or sharing settings restrict access or when the objects or fields are deleted or renamed.

#### See Also

- [Outcomes, Milestones, and Measures](https://help.salesforce.com/s/articleView?id=sales.enablement_outcomes.htm&release=264.0.0&type=5 "Before you start assembling a program in Salesforce, identify your program goals, including the outcome you want users to achieve and the incremental milestones they complete along the way. And, learn how to define the criteria for measuring and tracking progress against your goals.")
- [Prebuilt Enablement Measures](https://help.salesforce.com/s/articleView?id=sales.enablement_measures_overview.htm&release=264.0.0&type=5 "To help you get started with Enablement measures, some prebuilt measures are available and define criteria for completing some typical outcomes and milestones. Review the use cases, criteria, and applicable prerequisites for each prebuilt measure. Some prebuilt measures are available to start using right away, but others require extra setup, including measures that use Einstein Conversation Insights (ECI). In Program Builder, templates for programs that sales users take in Lightning Experience reference prebuilt measures.")