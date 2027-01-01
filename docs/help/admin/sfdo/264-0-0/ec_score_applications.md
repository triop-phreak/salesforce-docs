---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed032de84fb9fe9387f4a3588e16a47e2b054e0ed521446e4585ba440bc6a8d2
title: Score Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_score_applications.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_score_applications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6658e454b483977b573898cb324c039d0c152ca3e61a2a985d90bd026f40522e
description: Create rubrics in Education Cloud to evaluate applicants and score them based on the criteria you define. Make more informed decisions about who to offer admission to and whom to waitlist. Use rubrics to promote equity in the admissions process.
products:
  - Education
release: "264"
---
# Score Applications

Create rubrics in Education Cloud to evaluate applicants and score them based on the criteria you define. Make more informed decisions about who to offer admission to and whom to waitlist. Use rubrics to promote equity in the admissions process.

Creating, assigning, and using rubrics to score applications combines Salesforce objects, assessments, flows, and Omniscripts. The objects and flows are configured for institutions to use a single rubric when reviewing an Individual Application record. If your application process has different stages, like an application review, a phone interview, and an in-person interview, customize the objects and flows. This way, you can use a different rubric for each stage.

- **[Prepare Your Org for Scoring Applications](https://help.salesforce.com/s/articleView?id=sfdo.ec_prerequisites_for_scoring_applications.htm&release=264.0.0&type=5)**  
    To prepare your Salesforce org for scoring applications, enable Discovery Framework, create a queue, and update the page layout for individual applications.
- **[Create Rubric Assessment Questions with Apex Script](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_rubric_assessment_questions_with_apex_script.htm&release=264.0.0&type=5)**  
    Run an Apex script to create the questions that align with the scoring integration procedure that’s used for rubrics.
- **[Manually Create Rubric Assessment Questions](https://help.salesforce.com/s/articleView?id=sfdo.ec_manually_create_rubric_assessment_questions.htm&release=264.0.0&type=5)**  
    Create or import your own assessment questions to use as rubric criteria.
- **[Add Questions to a Rubric](https://help.salesforce.com/s/articleView?id=sfdo.ec_add_questions_to_a_rubric.htm&release=264.0.0&type=5)**  
    Create an Omniscript that includes assessment questions to use as a rubric to score applications.
- **[Connect Rubrics to Applications](https://help.salesforce.com/s/articleView?id=sfdo.ec_connect_rubrics_to_applications.htm&release=264.0.0&type=5)**  
    Create configuration records to represent your application review and connect it to the Omniscripts that you use to score applications in Education Cloud.
- **[Assign Application Reviews](https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_application_reviews.htm&release=264.0.0&type=5)**  
    Assign Individual Application records to reviewers so that they can score applications.