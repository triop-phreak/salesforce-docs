---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d3f925d5ca4bffae1dc2a9a82a2bdda155d0d378b516526545a701b2800c765
title: Key Account Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/life-sciences-key-account-management.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-key-account-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0094679653eb3d89c060ac57c98b2050b8102975ad7114fe0f10cb04d143a7c
products:
  - Life Sciences
---

{% include "../../../shared/partials/resource-lsc-customer-engagement-lists.md" %}

# Key Account Management

Key Account Management enables Key Account Managers (KAM) to strategically manage and engage with their most important customers. By using comprehensive account and territory plans, KAMs can set clear business objectives, track progress, and ensure alignment across global, affiliate, and territory levels. This structured approach enhances customer targeting accuracy and drives effective execution of strategic initiatives. With capabilities for creating multiple plans, defining specific objectives, and assigning tasks, the Key Account Management ensures alignment, collaboration, and effective execution of strategies to achieve desired business outcomes.

## Account Plan

Key account managers use Account Plans to enhance the accuracy of customer targeting and management by defining business objectives at the global, affiliate, and territory levels. Key Account Management in Life Sciences Cloud consists of five stages: Goal Setting, Targeting, Strategic Planning, Execution, and Reporting. An account can have multiple account plans, each with one or more objectives. Each objective can have one or more tactics, which are groups of tasks that can be tracked for progress and rolled up to higher objectives. Assign tasks and tactics to various team members for stakeholders and track them through sprints.

![Account Plan entity relationship diagram](https://developer.salesforce.com/media/life-sciences-dev-guide/lsc_key_account_plan_data_model.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/key-account-management-account-plan.html).

## Territory Plan

Key account managers use Territory Plans to enhance the accuracy of customer targeting and management by establishing business objectives at the Global, Affiliate, and Territory levels. These plans include setting goals, tracking progress, and reporting outcomes through the KAM operating model, which consists of five stages: Goal Setting, Execution, and Reporting. There are three types of objectives: Global Business objectives, Affiliate objectives, and Territory objectives, each serving a specific tracking purpose. Territory Plans can contain multiple objectives, each with corresponding tactics to monitor progress and achieve set goals effectively. Tracking tasks from tactics to objectives ensures a comprehensive approach to managing territories and achieving desired outcomes.

![Territory Plan entity relationship diagram](https://developer.salesforce.com/media/life-sciences-dev-guide/lsc_key_territory_plan_data_model.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/key-account-management-territory-plan.html).

## Key Account Management Objects in Life Sciences Customer Engagement

{{ resource-lsc-customer-engagement-lists-key-account-management }}

- [Account Plan Objective Visit](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/sforce_api_objects_accountplanobjectivevisit.htm)
- [Action Plan Visit](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/sforce_api_objects_actionplanvisit.htm)
- [Assessment Task Visit](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/sforce_api_objects_assessmenttaskvisit.htm)
- [Goal Definition Adoption Measure](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/sforce_api_objects_goaldefadoptionmeasure.htm)
- [Action Plan Template Adoption Measure](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/sforce_api_objects_actnplantmpladptnmeasure.htm)
- [Action Plan Template Item Adoption Measure](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/sforce_api_objects_actnplantmplitmadptnmeas.htm)

To learn more about all objects used in Life Sciences, see [Life Sciences Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm).

**See Also**

- [_Object Reference for the Salesforce Platform_: ActionPlanItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actionplanitem.htm)
- [_Object Reference for the Salesforce Platform_: ActionPlanTemplateVersion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actionplantemplateversion.htm)
- [_Object Reference for the Salesforce Platform_: ActionPlanTemplateItemValue](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actionplantemplateitemvalue.htm)
- [_Object Reference for the Salesforce Platform_: ActionPlanTemplateAssignment](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/sforce_api_objects_actionplantemplateassignment.htm)
- [_Object Reference for the Salesforce Platform_: ActionPlan](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actionplan.htm)
- [_Object Reference for the Salesforce Platform_: ActionPlanTemplate](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actionplantemplate.htm)
