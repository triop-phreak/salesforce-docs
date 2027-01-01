---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3dd833956b1e68ceb17886cffd328a8bcc1058256e0c240abf8af9573f4aa821
title: Pulse Check Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_pulse_check_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_pulse_check_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb7ce767af22fc5bfa1c88d9352c99b8edfdc92d8c4bae2a4e31b265ed3e72b7
description: Before creating or assigning pulse checks, review scheduling, learner eligibility, record limits, and program requirements. Select a unique omniprocess for each template; you can’t change it after creating pulse checks.
products:
  - Education
release: "264"
---
# Pulse Check Considerations

Before creating or assigning pulse checks, review scheduling, learner eligibility, record limits, and program requirements. Select a unique omniprocess for each template; you can’t change it after creating pulse checks.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

Review these considerations when you create and assign a pulse check.

- Select a start date for a recurring pulse check that's at least three days after the current date.
- You can assign pulse checks only to the learners with active cases or program enrollments of the selected record type.
- You can select up to 200 records at a time.
- Only a support program can relate to pulse checks created from the program enrollment records.
- You can’t modify the Omniprocess related to a pulse check template after you create pulse checks from the template.
- To avoid issues with the score graphs, select a unique omniprocess for each pulse check template.

SEE ALSO:

- [Create a Pulse Check Template](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_a_pulse_check_template.htm&release=264.0.0&type=5 "Create a pulse check template that links an Omniscript assessment to one-time or recurring schedule settings. Advisors use the template to create and assign pulse checks to learners without setting up the questions and schedule each time.")
- [Create an Assign a Pulse Check](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_and_assign_a_pulse_check.htm&release=264.0.0&type=5 "Create pulse checks with a template and assign them to learners to get their feedback.")