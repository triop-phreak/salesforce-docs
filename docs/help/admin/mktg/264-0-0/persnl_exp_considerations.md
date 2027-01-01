---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 226b51e8ffc9a5919d9f7000d59491d28b47fa00162dfe1d33355b806c01fea8
title: Experiment Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_exp_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d81d1025f7b688d9fc61efc5227c5efe556da17ff8e16e386f95c44afa89f42
description: When creating and running an experiment, keep these considerations in mind.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Experiment Considerations

When creating and running an experiment, keep these considerations in mind.

- Because you configure experiments on personalization points, the experiments inherit properties used to configure that personalization point. These inherited properties appear on the first page of the experiment configuration, and are used by the experiment. For example, the profile data graph is inherited from the personalization point. Profile data graph DMOs and selected fields are used to filter engagement signal metrics available for selection as primary and secondary metrics during experiment configuration.. The response template is also inherited from the personalization point. The response template setting determines whether the experiment tests recommendations, content, or some other custom experience, like a Salesforce agent.
- If an individual is eligible to participate in an experiment based on configured targeting rules, they can join that experiment. Qualifying individuals remain in the same cohort they’re assigned for the duration of the experiment. As long as individuals qualify, they can also participate in multiple experiments simultaneously.
- No matter what percentage of total eligible participants you assign to a cohort, each cohort must include a participant sample size of at least 1,000. This limit ensures proper statistical evaluation for chance to beat all and chance to beat control calculations.
- The first cohort is always the control. When you configure a control cohort, each variation cohort tests its variation against the control variation. The resulting calculation indicates a percentage chance of beating control in the experiment's analytics.
- You can choose not to configure a control cohort. In this case, you defer responses for the control cohort to use already-configured personalization decisions already configured on the personalization point.
- Weighted analysis is supported, so you can create cohorts of different traffic sizes. However, the total percentage of cohorts must equal 100%. Any unallocated percentage is automatically applied to the control cohort.

#### See Also

- [Create an Experiment](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_create.htm&release=264.0.0&type=5 "Create and run experiments to determine which recommender or personalized content performs best for a defined personalization point. Selecting metrics for the experiment to measure, and creating targeting rules for selecting eligible participants, you can test recommender effectiveness against control and variant cohorts that you define.")
- [Manage an Experiment](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_manage.htm&release=264.0.0&type=5 "When you configure and save a personalization experiment and save it, its status is Created. You can start, stop, archive, edit or delete an experiment at any time from the personalization point Related tab.")
- [View Experiment Analytics](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_view.htm&release=264.0.0&type=5 "Use the Analytics tab to control an experiment and view summary and detailed results in tables. Use the Data Visualization tab to compare variations against the control cohort in charts and summary cards, and see whether the experiment has a clear winner.")