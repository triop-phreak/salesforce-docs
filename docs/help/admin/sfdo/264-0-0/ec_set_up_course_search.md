---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 948c5de32ae6cd9e23fda9c080118d9123499f30f0035402b296f9567b6f32e9
title: Set Up Course Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_course_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_course_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0e0dbae2786a792a7d28b0c853ffdd91b5dd844fb9ca222b7c5042c39bb739a
description: To make upcoming and past courses and section details easily searchable on your Experience Cloud site, configure Course Search.
products:
  - Education
release: "264"
---
# Set Up Course Search

To make upcoming and past courses and section details easily searchable on your Experience Cloud site, configure Course Search.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52028e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52028e71 ">To set up Course Search and assign permission sets to users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52028e71 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

Before your start, make sure that you have configured learning courses and course offerings.

1. Assign Permissions to your users. See [Education Cloud Editions and Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ec_education_cloud_permission_sets.htm&release=264.0.0&type=5 "Review the supported editions for Education Cloud. Then learn about permissions and how to assign them.").
    - Assign the Education Cloud for Experience Cloud Access permission set to Students.
    - Assign the Education Cloud Guest Access permission set unauthenticated guest users.
2. Give Experience Cloud users access to the Course Offering object.
    
    Course offerings are sections of a learning course. Course offering records relate to an academic session within an academic term.
    
    1. From Setup, find and select **Permission Sets**.
    2. Select your cloned version of the Education Cloud for Experience Cloud Access permission set.
    3. Click **Object Settings** and then find and select **Course Offerings**.
    4. In the Object Permissions section, select **Enabled** for View All Fields.
3. Make sure that your organization-wide sharing settings give users access to objects that you want them to see in Course Search.
    
    For example, Course Offering, Academic Term, Academic Session, and Learning Achievement.
    
    See [Set Your External Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleView?id=platform.security_owd_external_setting.htm&type=5&language=en_US).
4. To make sure that unauthenticated guest users can use Course Search, give them Read access to the Waitlist Status field on Course Offering.
    1. From Setup, find and select **Permission Sets**.
    2. Select your cloned version of the Education Cloud Guest Access permission set.
    3. Click **Object Settings**, and then select **Course Offerings**.
    4. Click **Edit**.
    5. For Field Permissions, select **Read Access** for Waitlist Status.
    6. Save your changes.
    7. If you have added custom fields to the Course Offering, Learning, and Learning Course objects, repeat these steps to give guest users Read access to these fields.
5. Add Course Search to a page on your Experience Cloud site.
    1. From Setup, find and select **Digital Experiences**, and then select **All Sites**.
    2. Open the Experience Builder of your Experience Cloud site and then select the page that you want to add Course Search to.
        
        Alternatively, create a standard page for Course Search depending on your intended user experience.
    3. From the Components panel, drag **Course Search** onto the page canvas.
        
        If you created a page for Course Search, make the page publicly available.
6. Customize the details that you want to show in Course Search.
    1. On your Course Search page in Experience Builder, click the **Course Search** component.
    2. In the Configure Course Search Results section on the configuration panel, click **Select**, and then add up to five selected fields.
        
        There’s no validation to stop you from adding more than five fields, but only the first five are shown on the page.
    3. Save your selections.
    4. Similarly, add up to 10 selected fields to Course Details Fields.
        
        Accept the default options to show learning foundation items and learning achievements in the course overview.
    5. Similarly, add up to five selected fields to Course Section Details.
    6. If you don’t want to include the Subject field in Course Search, in the Basic Search section, deselect **Subject**.
    7. Publish your changes.

Course Search presents up to 15 academic terms for your search. To help students and staff make degree completion plans based on historical course offering data, make past academic terms show up in Course Search by setting an end date that’s before today’s date. To make an upcoming academic term show up in Course Search and available for enrollment in Course Registration, set the record to active.

If necessary, create a course offering schedule for each course offering to show section days and times in Course Search. To make a section’s days and times appear in Course Search, use the recurrence pattern builder on each course offering schedule record. For example, set the course offering frequency to weekly and to repeat on Mondays and Wednesdays.

SEE ALSO

- [Create a Learning Course](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_a_learning_course.htm&release=264.0.0&type=5 "Use the Learning Wizard in the Education Cloud Academic Operations app to create a learning course.")
- [Model Your Academic Calendar](https://help.salesforce.com/s/articleView?id=sfdo.ec_model_your_academic_calendar.htm&release=264.0.0&type=5 "Use Education Cloud objects to model your academic year, terms, and sessions.")
- [Model Courses and Curricula](https://help.salesforce.com/s/articleView?id=sfdo.ec_model_courses_and_curricula.htm&release=264.0.0&type=5 "Use Education Cloud objects to model your institution's learnings, courses, course offerings, and schedules.")