---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9368647c2542cede0788cb576115958b070a7625abb59e771f48c13d1a68e9f9
title: Term Grade
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_term_grades.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_term_grades.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1aff5fb4351fe9f5149963f4b4d67415b5a35ba824216de083f6b3896ee9a53
description: Term Grade stores student grades for a specific grading period.
products:
  - Education
release: "264"
---
# Term Grade

Term Grade stores student grades for a specific grading period.

- **[Sample Uses for Term Grade](https://help.salesforce.com/s/articleView?id=sfdo.eda_term_grades.htm&release=264.0.0&type=5)**  
    Term Grades are intended for tracking student grades. You can use them to mark grade milestones for a single Course Connection that spans multiple Terms, or multiple grade milestones for a single Term.
- **[Prerequisites](https://help.salesforce.com/s/articleView?id=sfdo.eda_term_grades.htm&release=264.0.0&type=5)**  
    Because Term Grades are used to capture a grade a student receives for a specific Course or Term, it's a good idea to have a Course Connection and Term already defined so you can associate the Term Grade with them. The fields aren't required to create a Term Grade, but having them in place is a good practice.
- **[Configure Term Grade](https://help.salesforce.com/s/articleView?id=sfdo.eda_term_grades.htm&release=264.0.0&type=5)**  
    Learn about the steps required to maintain the data.
- **[Create Term Grade Records](https://help.salesforce.com/s/articleView?id=sfdo.eda_term_grades.htm&release=264.0.0&type=5)**  
    Create term grade records from contacts, course offerings, or course connections in Education Data Architecture.

## Sample Uses for Term Grade

Term Grades are intended for tracking student grades. You can use them to mark grade milestones for a single Course Connection that spans multiple Terms, or multiple grade milestones for a single Term.

You can track Term Grades using numerical, percentage, or letter values. Let's look at some possible uses for the Term Grade object.

- University—Specify the grade that a student receives for a Course they’re taking for a specific period of time. For example, create a Term Grade record for a midterm grade, another for a final grade, and, if needed, one for a corrected grade.
- K-12—Specify grades for a full-year Course. For example, if a student is enrolled in a Course that spans a full year, create one Term Grade record for Semester 1 grading period, and another for Semester 2 grading period. And create a Term Grade record for the final grade for the Course itself.
- Online institution—Track self-paced online courses with a series of eight-week Terms that have a Term Grade record associated with each.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_tip.png)
    
    Tip When considering using Term Grade:
    
    - Don’t use Term Grades as a general gradebook for assignments, quizzes, and the like. Instead, use Term Grade records to track key grades for a given Term, like mid-term exams or final grades.
    - Create your own Type of Term Grade for any specific grading period within a Term.
    - Track the final grade a student receives for a specific Course Connection with the Grade field on a Course Connection instead of Term Grade.

## Prerequisites

Because Term Grades are used to capture a grade a student receives for a specific Course or Term, it's a good idea to have a Course Connection and Term already defined so you can associate the Term Grade with them. The fields aren't required to create a Term Grade, but having them in place is a good practice.

## Configure Term Grade

Learn about the steps required to maintain the data.

### Keep Up with Term Grade Updates

Consider these updates, depending on which version of EDA you originally installed:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32255e182">If Installed Before Version</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32255e185">Configuration Task</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d32255e182 ">1.74</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d32255e185 ">
                  <ul>
                    <li>Add the Term Grades related list to the HEDA Course Enrollment Layout.</li>

                    <li>
                      <p>Customize the HEDA Term Grade Layout to best support your use case. We recommend requiring important fields like Term, Term Grade, or Course Connection.</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d32255e182 ">1.84</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d32255e185 ">
                  <ul>
                    <li> Add the Term Grades related list to your Contact and Course Offering page layouts to best take advantage of these lookups. See <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_display_cust_obj_post_rel.htm" target="_blank">Display a New Custom Object After a Product Release.</a>
                    </li>

                    <li>
                      <p>Add the Contact and Course Offering lookup fields to the Term Grade layout. See <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_add_lookup_field.htm" target="_blank">Add a Lookup Field to a Page Layout</a>.</p>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## Create Term Grade Records

Create term grade records from contacts, course offerings, or course connections in Education Data Architecture.

Before you create a Term Grade record, create the record from which you want to track Term Grades. This will typically be a Contact, Course Offering, or Course Connection.

1. Enter Term Grade details. Don’t change the Contact or Course Connection names.
2. Click **Save**.