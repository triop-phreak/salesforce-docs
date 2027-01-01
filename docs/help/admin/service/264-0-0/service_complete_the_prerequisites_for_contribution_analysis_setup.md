---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 623e0f72d46a7eceebbe35fcd8673837d162eb741cb1ceb4aafae55b31c770f7
title: Complete the Prerequisites for Contribution Analysis Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_complete_the_prerequisites_for_contribution_analysis_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_complete_the_prerequisites_for_contribution_analysis_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f1c6c51be929cd47b7d08b346b75b831dede4144a5ed3f422e165fc0a0f9a80
description: Before you turn on Swarm Member Contribution Analysis, verify that these prerequisites are completed.
products:
  - Service Cloud
release: "264"
---
# Complete the Prerequisites for Contribution Analysis Setup

Before you turn on Swarm Member Contribution Analysis, verify that these prerequisites are completed.

1. Review [Contribution Analysis Considerations and Limitations](https://help.salesforce.com/s/articleView?id=service.service_contribution_analysis_considerations_and_limitations.htm&release=264.0.0&type=5 "So that you know when Contribution Analysis runs, what it costs, and what it doesn't do, review these considerations and limitations before you turn it on.").
2. Turn on and set up Agentic Swarming.
    1. From Setup, in the Quick Find box, enter Swarming, and then select **Swarming**.
    2. Verify that **Slack** is selected in the Select a Collaboration Tool field and that Use Agentic Swarming in Slack is turned on.
3. Turn on Einstein.
    
    1. From Setup, in the Quick Find box, enter Einstein Setup, and then select **Einstein Setup**.
    2. Verify that Einstein is turned on.
    
    ![Einstein turned on in Einstein Setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/service_complete_the_prerequisites_for_contribution_analysis_setup_einstein.png)
4. Optionally, set a default workflow user. Contribution Analysis runs from the Analyze Swarm Contribution record-triggered flow on an asynchronous path.
    
    1. From Setup, in the Quick Find box, enter Process Automation Settings, and then select **Process Automation Settings**.
    2. Verify that a user is specified in the Default Workflow User field.
    
    ![A user specified in the Default Workflow User field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/service_complete_the_prerequisites_for_contribution_analysis_setup_workflow_user.png)

#### See Also

- [_Salesforce Help_: Set Up Agentic Swarming](https://help.salesforce.com/s/articleView?id=service.service_set_up_agentic_swarming.htm&release=264.0.0&type=5 "Agentic Swarming brings AI-powered resolution and a single view of Slack conversations and Salesforce data, giving your teams the ability to fix complex cases with less friction.")
- [_Salesforce Help_: Identify Your Salesforce Org’s Default Workflow User](https://help.salesforce.com/s/articleView?id=platform.workflow_defaultuser.htm&type=5&language=en_US)