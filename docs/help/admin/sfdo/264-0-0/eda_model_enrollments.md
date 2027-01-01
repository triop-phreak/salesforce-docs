---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd2d94c5197e7bdacaf672291ab10c9a9f6676b4b19107d657bacf2f324fe8c3
title: Model Enrollments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_model_enrollments.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_model_enrollments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b1540794dee05a9c2e5cbab993958281c9b21197aa6e00d14c616b032066dc2
description: Use the Program Enrollment and Affiliation objects to track a student's enrollments in academic and other programs.
products:
  - Education
release: "264"
---
# Model Enrollments

Use the Program Enrollment and Affiliation objects to track a student's enrollments in academic and other programs.

- **[Model Enrollments](https://help.salesforce.com/s/articleView?id=sfdo.eda_model_enrollments.htm&release=264.0.0&type=5)**  
    Student enrollments in academic or other program offerings are modeled with the Program Enrollment and Affiliation objects.
- **[Contacts' Program Enrollments](https://help.salesforce.com/s/articleView?id=sfdo.eda_model_enrollments.htm&release=264.0.0&type=5)**  
    As we previously explored, BS Biology is an example of a degree-granting Academic Program. Consider now a student, Shay West, who decides to major in Biology and officially enrolls in the Academic Program. A Program Enrollment record represents the enrollment. It relates Shay's Contact record to the BS Biology Academic Program record.
- **[Program Enrollments In Parallel with Affiliations](https://help.salesforce.com/s/articleView?id=sfdo.eda_model_enrollments.htm&release=264.0.0&type=5)**  
    The Program Enrollment object relates a Contact to an Academic Program (Account). Specifically, it tracks a _student_ Contact's enrollment data, such as enrollment dates and enrollment status. Program Enrollment serves a more specialized purpose than the Affiliation object, which similarly relates any kind of Contact—not just students—to any kind of Account—not just Academic Program Accounts. In EDA, Program Enrollments and Affiliations are used in parallel and come preconfigured with automation to keep their data in sync.
- **[Connect the Dots Between Enrollments and Program Offerings](https://help.salesforce.com/s/articleView?id=sfdo.eda_model_enrollments.htm&release=264.0.0&type=5)**  
    Now that you've seen how to model the entities that administer Academic Programs, the programs themselves, and the students who enroll in those programs, we can connect the dots to create a bigger picture of these object relationships.
- **[Enrollments in Programs Versus Courses](https://help.salesforce.com/s/articleView?id=sfdo.eda_model_enrollments.htm&release=264.0.0&type=5)**  
    Program Enrollments are for tracking students enrolling in degree programs, other types of academic programs, or other types of programs in general.

## Model Enrollments

Student enrollments in academic or other program offerings are modeled with the Program Enrollment and Affiliation objects.

![Diagram of the relationships between the Contact, Account (Academic Program), Program Enrollment, and Affiliation objects](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/edu_model_erd_enrollments.png)

## Contacts' Program Enrollments

As we previously explored, BS Biology is an example of a degree-granting Academic Program. Consider now a student, Shay West, who decides to major in Biology and officially enrolls in the Academic Program. A Program Enrollment record represents the enrollment. It relates Shay's Contact record to the BS Biology Academic Program record.

Looking at the full list of Program Enrollments on Shay's Contact record, we can see how his interests are shaping his educational journey at Connected University.

  
| Program Enrollment ID | Related Academic Program | Represents Student's |
| --- | --- | --- |
| PE-2281 | BS Biology | Major degree |
| PE-2282 | Neurobiology Concentration | Concentration within the major |
| PE-2405 | Philosophy Minor | Minor degree |
| PE-3970 | Study Abroad | Specialized study program |

Similarly, the Program Enrollment records on the Contact record for a third-grader at Delano Elementary School could look something like this example.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5698e226">Program Enrollment ID</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5698e229">Related Academic Program</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5698e232">Represents Student's</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Program Enrollment ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d5698e226 ">PE-0106</td>

              <td data-label="Related Academic Program" class="slds-cell-wrap" style="vertical-align:top;" headers="d5698e229 ">Third Grade</td>

              <td data-label="Represents Student's" class="slds-cell-wrap" style="vertical-align:top;" headers="d5698e232 ">
                <p>Enrollment in third grade</p>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-tip"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_tip.png" alt="Tip"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Tip</span> If you're using K-12 Architecture
                      Kit, the Grade Enrollment object lets you model grade enrollments
                      specifically.</div>
                  </div>
                </div>
              </td>

            </tr>
            <tr class="">
              <td data-label="Program Enrollment ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d5698e226 ">PE-0158</td>

              <td data-label="Related Academic Program" class="slds-cell-wrap" style="vertical-align:top;" headers="d5698e229 ">General Ed Transportation</td>

              <td data-label="Represents Student's" class="slds-cell-wrap" style="vertical-align:top;" headers="d5698e232 ">School bus rider registration</td>

            </tr>
            <tr class="">
              <td data-label="Program Enrollment ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d5698e226 ">PE-0352</td>

              <td data-label="Related Academic Program" class="slds-cell-wrap" style="vertical-align:top;" headers="d5698e229 ">Extended Day Support Program</td>

              <td data-label="Represents Student's" class="slds-cell-wrap" style="vertical-align:top;" headers="d5698e232 ">After-school program registration</td>

            </tr>
          </tbody>
        </table>

See [Model Program Offerings](https://help.salesforce.com/s/articleview?id=sfdo.eda_model_program_offerings.htm).

## Program Enrollments In Parallel with Affiliations

The Program Enrollment object relates a Contact to an Academic Program (Account). Specifically, it tracks a _student_ Contact's enrollment data, such as enrollment dates and enrollment status. Program Enrollment serves a more specialized purpose than the Affiliation object, which similarly relates any kind of Contact—not just students—to any kind of Account—not just Academic Program Accounts. In EDA, Program Enrollments and Affiliations are used in parallel and come preconfigured with automation to keep their data in sync.

For example, remember Connected University student, Shay West, who's majoring in Biology? Shay's Contact record is related to the BS Biology Academic Program (Account) record by a Program Enrollment record, PE-2281. When that Program Enrollment record was created, Affiliation record AF-005967 was created automatically at the same time.

![Corresponding diagram of information](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/edu_model_pe_affil.png)

Even though the Affiliation connects the same two records connected by the Program Enrollment, it tracks more general-purpose data. It's one of a Contact's many affiliated Accounts, and tracks students', faculty members', and other people's involvement with campus and community organizations. Program Enrollment details don't apply to all types of Affiliations. Nor do they apply to all types of Contacts, which is why Program Enrollment data is tracked in a separate but related object.

Students' Program Enrollments can be changeable, as they explore their interests and complete various prerequisites before committing to an academic plan. And of course, plans sometimes change. If Shay changes majors, departments, or even colleges, someone makes sure that his Program Enrollment details are either updated, deleted, or created anew, and EDA automation keeps his corresponding Affiliation details updated, too.

## Connect the Dots Between Enrollments and Program Offerings

Now that you've seen how to model the entities that administer Academic Programs, the programs themselves, and the students who enroll in those programs, we can connect the dots to create a bigger picture of these object relationships.

In this diagram, trace the connections that tell this part of the academic story for Biology major Shay West—from his Contact record to his affiliated Accounts, to his Program Enrollment in the major, to the Program Plan he's been assigned, and requirements for this academic plan.

![Corresponding diagram of information](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/edu_model_pe_affil_courses.png)

## Enrollments in Programs Versus Courses

Program Enrollments are for tracking students enrolling in degree programs, other types of academic programs, or other types of programs in general.

To track students enrolling in individual classes, use the Course Connection object, which relates a Contact to a Course Offering. See [Model Courses and Curricula](https://help.salesforce.com/s/articleview?id=sfdo.eda_model_courses_curricula.htm).