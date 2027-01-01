---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4b4a8b9a2f5e1ed23f84703fb86ba8e2ac2009d018386faf99826981d0951ab
title: Pulse Checks for Learner Feedback
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_pulse_checks_for_learner_feedback.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_pulse_checks_for_learner_feedback.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92089756bfd331eb8bc7924d951d9461276b4e20503c851f907615dcaeb11784
description: Advisors can send one-time or recurring pulse checks to learners in Education Cloud to gather feedback on their engagement, satisfaction, and well-being. Learners respond on the learner portal, and advisors track responses and sentiment over time from the learner's case record.
products:
  - Education
release: "264"
---
# Pulse Checks for Learner Feedback

Advisors can send one-time or recurring pulse checks to learners in Education Cloud to gather feedback on their engagement, satisfaction, and well-being. Learners respond on the learner portal, and advisors track responses and sentiment over time from the learner's case record.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

Advisors can create recurring or one-time pulse checks from templates and assign them to learners. Learners are notified when pulse checks are assigned to them, and can respond on the learner portal.

On the Pulse Checks tab of a learner’s case record page, you can:

- View the status of the assigned pulse checks.
- View the instances of an assigned pulse check and the submitted responses.
- View the pulse check score graphs to track and understand the learner’s sentiment over time.

A pulse check record is related to a learner’s case record type or support program. These objects represent the pulse checks data:

- Assessment Envelope
- Assessment Envelope Item
- Pulse Check
- Pulse Check Template

- **[Set Up Pulse Checks](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_pulse_checks.htm&release=264.0.0&type=5)**  
    Configure your org preferences and object sharing settings to enable pulse checks.
- **[Create Assessment Questions for Pulse Checks](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_assessment_questions_for_pulse_checks.htm&release=264.0.0&type=5)**  
    Set up the questions that learners answer in a pulse check, and score their responses so advisors can track learner sentiment over time. Build the assessment as an Omniscript, share it with portal users, and use a decision matrix and flow to calculate response scores.
- **[Create Pulse Check Questions with Icon Responses](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_assessment_questions_with_icon_responses.htm&release=264.0.0&type=5)**  
    Use the icon data type in Education Cloud to create pulse check assessment questions that students can respond to with emojis. Create a rating scale by assigning numeric values to the icon responses and view the student’s sentiments over time with score graphs.
- **[Create a Pulse Check Template](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_a_pulse_check_template.htm&release=264.0.0&type=5)**  
    Create a pulse check template that links an Omniscript assessment to one-time or recurring schedule settings. Advisors use the template to create and assign pulse checks to learners without setting up the questions and schedule each time.
- **[Pulse Check Considerations](https://help.salesforce.com/s/articleView?id=sfdo.ec_pulse_check_considerations.htm&release=264.0.0&type=5)**  
    Before creating or assigning pulse checks, review scheduling, learner eligibility, record limits, and program requirements. Select a unique omniprocess for each template; you can’t change it after creating pulse checks.
- **[Create and Assign a Pulse Check](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_and_assign_a_pulse_check.htm&release=264.0.0&type=5)**  
    Create pulse checks with a template and assign them to learners to get their feedback.