---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 311330223ec0d8ea2082da290da568a92487076f8b657cfec8a898f17c54a56a
title: Enrollment Eligibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_enrollment_eligibility_educhars.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_enrollment_eligibility_educhars.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebad1d9e2492a79aa194fae76525f636a10a786e47d5ea16a5096bf7194809ed
description: Use educational characteristics to manage enrollment eligibility and communicate eligibility criteria to students during course registration. Registrars define and assign identity-based attributes to students that apply to specific time frames. The registration process evaluates a student's attributes against course requirements to determine their eligibility.
products:
  - Education
release: "264"
---
# Enrollment Eligibility

Use educational characteristics to manage enrollment eligibility and communicate eligibility criteria to students during course registration. Registrars define and assign identity-based attributes to students that apply to specific time frames. The registration process evaluates a student's attributes against course requirements to determine their eligibility.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and Education Cloud Advanced Academic Operations for Experience Cloud add-on</td></tr></tbody></table>

Educational characteristics define time-bound, identity-based attributes for students, such as field of study, honors status, or cohort affiliation, to determine eligibility for course registration. For example, the registrar creates Biology Major, Senior, and Junior educational characteristics for the Academic Profile type. For the Spring academic term, the registrar assigns Biology Major and Senior to Student A, and Biology Major and Junior to Student B. Each educational characteristic record generates a corresponding educational characteristic requirement record for assignment to courses.

To prepare for the Spring registration period, the registrar defines and then assigns the Biology Major and Senior requirements to courses that only accept seniors in Biology. For courses open to both juniors and seniors, the registrar uses a guided setup to define the requirement logic—(Junior OR Senior) AND Biology Major.

During Spring registration, Student A is eligible to register for both sets of courses. Student B is only eligible to register for courses that accept juniors. In the Course Search and Registration portal, students can see the requirements for all courses and make informed enrollment decisions.

- **[Prerequisites for Educational Characteristics Configuration](https://help.salesforce.com/s/articleView?id=sfdo.ec_prereqs_for_educhars_configuration.htm&release=264.0.0&type=5)**  
    Before you create educational characteristics and requirements for enrollment eligibility, set up Course Search and Registration.
- **[Create and Assign Educational Characteristics to Students](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_and_asign_educahrs_to_students.htm&release=264.0.0&type=5)**  
    To determine a student's eligibility for a course during a specific time frame, define and assign educational characteristics.
- **[Assign Educational Characteristic Requirements to Courses](https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_educhar_reqs_to_courses.htm&release=264.0.0&type=5)**  
    To confirm a student’s eligibility during registration, assign educational characteristic requirements to a learning or a course offering.
- **[Create a Rule for Multiple Educational Characteristic Requirements](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_complex_educhar_reqs.htm&release=264.0.0&type=5)**  
    Use the guided setup to include multiple educational characteristic requirements in a rule. For example, define a requirement that accepts juniors and seniors, or one that accepts juniors or seniors only with an Honors status.