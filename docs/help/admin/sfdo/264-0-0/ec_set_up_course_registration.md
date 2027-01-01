---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 195ccbe0b9d1f1134014a2223892f520b6bda7ae3ffe34d2547453601e2b7a04
title: Set Up Course Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_course_registration.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_course_registration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd65bddf134e86bfae5365732b4d2a53df5da19fe4d83ee0a11fd03e795ec855
description: To streamline students' course registration on your Experience Cloud site, turn on Advanced Academic Operations and assign the appropriate permission sets.
products:
  - Education
release: "264"
---
# Set Up Course Registration

To streamline students' course registration on your Experience Cloud site, turn on Advanced Academic Operations and assign the appropriate permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and Education Cloud Advanced Academic Operations for Experience Cloud add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d169552e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d169552e71 ">To turn on Advanced Academic Operations and assign permission sets to users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d169552e71 ">Education Cloud Full Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d169552e71 ">To edit relevant objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d169552e71 ">Education Cloud Advanced Academic Operations Admin Access</td>

          </tr>
        </tbody>
      </table>

Before you begin, complete these prerequisites:

- [Set up Course Search](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_course_search.htm&release=264.0.0&type=5 "To make upcoming and past courses and section details easily searchable on your Experience Cloud site, configure Course Search.") so that students can search for courses and view course details.
- [Set up picklist values](https://help.salesforce.com/s/articleView?id=sfdo.ec_review_picklist_values.htm&release=264.0.0&type=5 "To function properly and give your users a consistent experience, Education Cloud requires picklist values on certain fields.") for the Participation Status field on the Course Offering Participant object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Advanced Academic Operations turns on the Course Registration portal and several save hooks and automations. These automations can prevent your existing custom student information system portal from running properly. For example, Advanced Academic Operations prevents overenrollment or double enrollment. Contact your Salesforce admin to discuss your options.

1. [Turn on Advanced Academic Operations](https://help.salesforce.com/s/articleView?id=sfdo.ec_advanced_academic_operations.htm&release=264.0.0&type=5 "Use Advanced Academic Operations to extend Education Cloud with student information system (SIS) capabilities that streamline and automate academic processes.").
    
    Activate Advanced Academic Operations in Set Up Education Cloud.
2. [Assign relevant permissions to your users](https://help.salesforce.com/s/articleView?id=sfdo.ec_advanced_academic_operations.htm&release=264.0.0&type=5 "Use Advanced Academic Operations to extend Education Cloud with student information system (SIS) capabilities that streamline and automate academic processes.").
    - For Salesforce admins, assign Education Cloud Advanced Academic Operations Admin Access.
    - For Experience Cloud users, assign Education Cloud Advanced Academic Operations for Experience Cloud Access.
3. Set up your academic term enrollment record page.
    1. From Setup, click **Object Manager**, and then select **Academic Term Enrollment**.
    2. Click **Page Layouts** and then click **Academic Term Enrollment Layout**.
    3. Make sure that the Academic Term Registration Timeline field is in the Information section under Academic Term Enrollment Detail.
    4. Save your changes.
4. Set up your academic term registration timeline record page.
    1. From Setup, click **Object Manager**, and then select **Academic Term Registration Timeline**.
    2. Click **Page Layouts** and then click **Academic Term Registration Timeline Layout**.
    3. Make sure that the Default, Eligibility Criteria, and Published fields are in the Information section under Academic Term Registration Timeline Detail.
    4. Save your changes.
5. Turn on course registration for each student.
    
    1. Create an academic term enrollment record and relate it to the corresponding academic term.
    2. In Learner Contact, search for a student and select the student.
    3. Enter the enrollment date, enrollment reason, and enrollment status.
    4. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note If you try to assign a student multiple academic term enrollment records in the same academic term, only the most recently created academic term enrollment record applies.
6. Create a registration window for each student for a specific term.
    1. On the same academic term enrollment record, from the Academic Term Registration Timeline field, create a record.
    2. Select the corresponding academic term.
    3. Set opening and closing dates for the registration.
    4. To make this academic term registration timeline the default registration window, select **Published** and **Default**.
    5. Save your changes.
7. Give students access to view their own academic term enrollment records.
    1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **Settings**.
    2. In the Sharing Sets section, click **New**.
    3. Enter a label and sharing set name.
    4. Move the profile that you use for students to the Selected Profiles column.
    5. In Configure Access, click **Set Up**, and then set these mappings.
        
        - Select **Contact** as the user.
        - Select **LearnerContact** as the target academic term enrollment.
        - Select **Read Only** as the access level.
    6. Click **Update**.
    7. Save your changes.
8. If necessary, verify the settings of the holds that block students from course registration. See [Create Records for Restrictions in Prepare the Data for Holds](https://help.salesforce.com/s/articleView?id=sfdo.ec_prepare_data_for_holds.htm&release=264.0.0&type=5).

After a student registers for a course, Education Cloud creates a course offering participant record with an enrolled status. This record links the student’s account, the course offering, and academic term enrollment records together.

To view all enrollments in a specific section of a course, go to Course Offerings, select a record, and view all course offering participant records in the related list. If the Course Offering Participant related list isn't visible, add it to the Course Offering page layout.