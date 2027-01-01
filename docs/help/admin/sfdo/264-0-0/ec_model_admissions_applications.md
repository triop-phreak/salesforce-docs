---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65a98a4681c1a07a846860e2502dd819a256479e5b2f630c6dcdc9baaecefa43
title: Model Admission Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_model_admissions_applications.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_model_admissions_applications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad9b7cc3c31f082c5b1deea5c6f8ae628abfeb529ffd9f52c21ac54bba5a3166
description: Use Education Cloud objects to review and manage an applicant's information, education history, and qualifications.
products:
  - Education
release: "264"
---
# Model Admission Applications

Use Education Cloud objects to review and manage an applicant's information, education history, and qualifications.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

Application management uses multiple objects to model an applicant's information. This table explains how the admissions objects work in the application process.

 
| Object | How It Relates to Applications |
| --- | --- |
| Academic Term Enrollment | Represents the academic term that the applicant enrolls in. |
| Application Decision | Represents the publicly released decision for an application to an institution. |
| Application Review | Represents a review performed for an application to an institution. |
| Individual Application | Related to the account of the person who submits an application to an institution or a program. Can also be related to the contact who prepares an application on behalf of the applicant. |
| Person Account | Stores information about a person who submits an application to an institution or program. |
| Preliminary Application Reference | Stores applications that are in progress so that applicants can finish an application at a later time. |

When an applicant registers on your learner portal, Education Cloud automatically creates a person account for them. To prevent duplicate records, if you convert person accounts to Experience Cloud users, make sure to include an email address on the existing person account.

Education Cloud provides flow templates to automatically create a case for an applicant and assign the case to the appropriate support staff. You can also automatically close a case when an application is rejected, canceled, or when the applicant enrolls in the institution.

## Applicant Data Record Examples

See an example of how Education Cloud structures data records for an applicant.

Student Madison Hadzic is a senior at Daisy Bates Academy, and she's applying to Astro University for undergraduate admission in the 2023 fall term. Education Cloud creates these records for Madison's application.

   
| Record | Record Name | Record Created When... | Record Represents... |
| --- | --- | --- | --- |
| Application Case | 00001003 | Madison submits her application to Astro University. | The case that's assigned to Madison. |
| Contact Contact Relationship | CCR-006147 | Madison enters a family member, such as a guardian or sibling, on her application. | The relationship between Madison and her family member. |
| Contact Profile | 00049821 | Madison submits her application to Astro University. | Profile details related to the Madison's person account. |
| Document Checklist Item | Personal Essay | Madison uploads her college application essay. | A file that's associated with Madison's application. |
| Individual Application | IA-2681 | Madison submits her application to Astro University. | A person's admissions application. |
| Person Account | Madison Hadzic | Madison registers on Astro University's learner portal to submit her application. | The person account for Madison. |
| Person Education | High School Diploma | Madison enters her high school education history or a guardian's education level. | Details about Madison's education history at an institution or grade level. |
| Person Employment | Acme Products | Madison lists an employer for her guardian. | Employment details for Madison or her guardian. |
| Person Examination | PEX-005971 | Madison enters her scores from a standardized test. | The composite or single-section score for a standardized test. |
| Person Language | PL-0804 | Madison enters a language in the Language Proficiency section of the application form. | Madison's proficiency in a given language. |
| Preliminary Application Reference | PAR-004581 | Madison starts an application. | The initial application form before submission. |

See Also:

- [Create an Education Portal](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_an_education_portal.htm&release=264.0.0&type=5 "Build a portal for your applicants, students, and alumni to access your institution's services.")
- [Automate Academic Processes](https://help.salesforce.com/s/articleView?id=sfdo.ec_automate_academic_processes.htm&release=264.0.0&type=5 "Use flows to automate your academic processes such as creating and assigning cases, or automate the application review process.")