---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 525599fe661c919da98571e345f031a4d9c4b4f2b372d1542fa35f3bebffcdee
title: Term
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_term.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_term.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 808d62bbcb65706d9743294d21eacaf1da2f41c274675bbeaf0648a322160730
description: Term represents an academic period when your institution is in session.
products:
  - Education
release: "264"
---
# Term

Term represents an academic period when your institution is in session.

- **[Sample Uses for Term](https://help.salesforce.com/s/articleView?id=sfdo.eda_term.htm&release=264.0.0&type=5)**  
    The Term object defines not only the dates when a Course is offered, but also the Term Type, Grading Period Sequence, Instructional Days, and a Parent Term (if it's part of a period defined by a larger Term).
- **[Configure Term](https://help.salesforce.com/s/articleView?id=sfdo.eda_term.htm&release=264.0.0&type=5)**  
    Consider these updates, depending on which version of Education Data Architecture you originally installed.
- **[Create Term Records](https://help.salesforce.com/s/articleView?id=sfdo.eda_term.htm&release=264.0.0&type=5)**  
    Create Term records for specific periods of time you want to track at your school. Typically, you create multiple records when you first start implementing Term data.

## Sample Uses for Term

The Term object defines not only the dates when a Course is offered, but also the Term Type, Grading Period Sequence, Instructional Days, and a Parent Term (if it's part of a period defined by a larger Term).

- University—Set up one set of Terms for the Business School and a different set for the Law School.
- Any educational institution—Specify a hierarchy of Terms, such as a 2018-2019 School Year parent Term with nested child Terms, 2018-2019 School Year Fall Semester and 2018-2019 School Year Spring Semester.

## Configure Term

Consider these updates, depending on which version of Education Data Architecture you originally installed.

### Keep Up With Term Updates

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37461e128">If Installed Before Version</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37461e131">Configuration Task</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d37461e128 ">1.67</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d37461e131 ">
                  <ul>
                    <li>Add the Parent Term, Type, Instructional Days, and Grading Period Sequence fields to the Term page layout.</li>
                    <li>Add the Terms related list to the appropriate Account page layout (for example, the Organization Layout).</li>
                  </ul>
                  <p style="margin-bottom:0;"> Learn about updating page layouts in <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_display_cust_obj_post_rel.htm" target="_blank">Display a New Custom Object After a Product Release</a>. </p>
                </td>

              </tr>
            </tbody>
          </table>

## Create Term Records

Create Term records for specific periods of time you want to track at your school. Typically, you create multiple records when you first start implementing Term data.

Before you create a Term, you must have an Account set up to relate to it (for example, an Account that represents the entire school, or a school within a school).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_tip.png)

Tip When creating Term records, consider:

- Specifying "Part of Term" for the Type option if you offer six-week mini-terms or you segment your summer session into periods A through D.
- Providing details about a Term’s relationship to other Terms. For example, enter the Parent Term that a Term is nested under, or enter a Grading Period Sequence that this Term represents ("1" for the first quarter, “2” for the second quarter, and so on).
    
    With Terms, you can define as many levels of detail as needed for your institution’s model. For example, some schools define an Academic Year with a Summer Term that then has Summer 1 (8 weeks) and Summer 2 (8 weeks) nested under it.

1. From an Account record, like a Department, click **New** in the Terms related list.
2. Enter start and end dates for the Term. Don’t change the Account name.
3. Fill in optional fields as needed. Click **Save & New**, and continue creating additional Term records as needed.