---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6456a5de5de625c4e89e9a22f3126c16ca6bbcc3fa9e9f22c159d055ef341aa
title: Use Data Loader to Extract and Load Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_use_data_loader_to_extract_and_load_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_use_data_loader_to_extract_and_load_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8490026947a05263afc706bda4543dc3bddef4a26944d7b6c05713c1a221c2f9
description: Download the required SDL files and then use Data Loader to extract and load your data into the target shadow objects.
products:
  - Education
release: "264"
---
# Use Data Loader to Extract and Load Data

Download the required SDL files and then use Data Loader to extract and load your data into the target shadow objects.

Ensure that:

- [EDA Migration Shadow Objects](https://login.salesforce.com/packaging/installpackage.apexp?p0=04t4u000000pjht) is installed in your target (Education Cloud) org
- Data Loader is installed in your source and target orgs. See [Download and Install Data Loader](https://developer.salesforce.com/docs/atlas.en-us.dataloader.meta/dataloader/loader_install_mac.htm).

1. Download the SDL files from your target (Education Cloud) org:
    1. Log in to your target (Education Cloud) org.
    2. From Setup, in the Quick Find box, enter Static Resources, and then select **Static Resources**.
    3. Select **EDA\_EDC\_Org2Org\_SDLs** from the list.
    4. Click **View file**.
        
        A compressed (.zip) file is saved to your local machine.
    5. Extract the SDL files from the compressed file.
2. Use Data Loader to export the data from your source org into a CSV (.csv) file.
    
    See [Using Data Loader](https://developer.salesforce.com/docs/atlas.en-us.dataloader.meta/dataloader/configuring_the_data_loader.htm). <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <thead class="slds-text-title_caps ">
              <tr><th class="slds-cell-wrap" scope="col" id="d149117e79">EDA Object API Name</th>
              <th class="slds-cell-wrap" scope="col" id="d149117e81">Shadow Object Name</th>
              <th class="slds-cell-wrap" scope="col" id="d149117e83">Shadow Object API Name</th>
              <th class="slds-cell-wrap" scope="col" id="d149117e85">SDL File Name</th>
            </tr></thead>
            <tbody><tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">Account</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA Shadow Account_V1</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_Account_V1__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">EDA_Shadow_Account</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">Contact</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA Shadow Contact</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_Contact__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">EDA_Shadow_Contact</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">User</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA Shadow User</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_User__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">
                <p>UserMigration_LimitedFields</p>
                <p>EDA_Shadow_User</p>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">Opportunity</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA Shadow Opportunity</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_Opportunity__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">EDA_Shadow_Opportunity</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">Case</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA Shadow Case</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_Case__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">EDA_Shadow_Case</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">Lead</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA Shadow Lead</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_Lead__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">EDA Shadow Lead</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">UserRole</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA Shadow UserRole</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_UserRole__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">EDA_Shadow_UserRole</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">RecordType</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA Shadow RecordType</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_RecordType__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">EDA_Shadow_RecordType</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">BusinessHours</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA Shadow Business Hours</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_Business_Hours__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">EDA_Shadow_BusinessHours</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">hed__Relationship__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA Shadow Relationship</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_hed_Relationship__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">EDA Shadow Relationship</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">hed__Contact_Language__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA Shadow ContactLanguage</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_hed_Contact_Language__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">EDA Shadow ContactLanguage</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">hed__Education_History__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA Shadow EducationHistory</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_hed_EducationHistory__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">EDA_Shadow_EducationHistory</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">hed__Affiliation__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA Shadow NPSP Affiliation</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_hed_Affiliation__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">EDA Shadow NPSP Affiliation</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">hed__Facility__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA Shadow Facility</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_hed_Facility__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">EDA Shadow Facility</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">hed__Term__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA Shadow Term</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_hed_Term__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">EDA Shadow Term</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">hed__Course__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA_Shadow_Course</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_hed_Course__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">EDA Shadow Course</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">hed__Course_Offering__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA Shadow CourseOffering</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_hed_CourseOffering__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">EDA Shadow hed CourseOffering</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">hed__Program_Plan__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA Shadow program plan</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_program_plan__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">EDA Shadow ProgramPlan</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">hed__Course_Offering_Schedule__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA Shadow Course Offering Schedule</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_hed_Course_Offering_Schedule__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">EDA_Shadow_CourseOfferingSchedule</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">hed__Plan_Requirement__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA Shadow Plan Requirement</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_Plan_Requirement__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">EDA Shadow PlanRequirement</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">hed__Program_Enrollment__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA Shadow ProgramEnrollment</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_hed_Program_Enrollment__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">EDA Shadow ProgramEnrollment</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">hed__Course_Enrollment__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA Shadow CourseConnection</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_hed_Course_Enrollment__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">EDA Shadow CourseConnection</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">hed__Term_Grade__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">EDA Shadow Term Grade</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">EDA_Shadow_hed_Term_Grade__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">EDA Shadow Term Grade</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">SSH_Shadow_sfal_Alert__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">SSH_Shadow_Alert</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">SSH_Shadow_sfal_Alert__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">Shadow_Alert</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">sfal__SuccessPlanTemplate__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">SSH_Shadow_SuccessPlanTemplate</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">SSH_Shadow_sfal_SuccessPlanTemplate__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">SSH Shadow SuccessPlanTemplate</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">sfal__SuccessPlan__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">SSH Shadow SuccessPlan</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">SSH_Shadow_sfal_SuccessPlan__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">SSH Shadow SuccessPlan</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">hed__Application__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">AC Shadow Application</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">AC_Shadow_hed_Application__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">AC Shadow Application</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">hed__Test__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">AC Shadow Test</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">AC_Shadow_hed_Test__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">AC Shadow Test</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">hed__Test_Score__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">AC Shadow TestScore</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">AC_Shadow_hed_Test_Score__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">AC Shadow TestScore</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">randa__Application_Review__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">AC Shadow ApplicationReview</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">AC_Shadow_randa_Application_Review__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">AC Shadow ApplicationReview</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">sfal__Topic__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">SSH Shadow Topic</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">SSH_Shadow_sfal_Topic__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">SSH Shadow Topic</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">sfal__Appointment__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">SSH Shadow Appointment</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">SSH_Shadow_sfal_Appointment__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">SSH Shadow Appointment</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">sfal__AppointmentAttendee__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">SSH Shadow Appointment Attendee</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">SSH_Shadow_sfal_AppointmentAttendee__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">SSH Shadow Appointment Attendee</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">sfal__RoleTopicSetting__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">SSH Shadow Role Topic Setting</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">SSH_Shadow_sfal_RoleTopicSetting__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">SSH Shadow RoleTopicSetting</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">sfal__AppointmentLocation__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">SSH_Shadow_Appointment Location</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">SSH_Shadow_sfal_AppointmentLocation__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">SSH Shadow AppointmentLocation</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">Shadow_Event__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">Shadow Event</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">Shadow_Event__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">Shadow_Event__c</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="EDA Object API Name" headers="d149117e79">Shadow_Task__c</td>
              <td class="slds-cell-wrap" data-label="Shadow Object Name" headers="d149117e81">Shadow Task</td>
              <td class="slds-cell-wrap" data-label="Shadow Object API Name" headers="d149117e83">Shadow_Task__c</td>
              <td class="slds-cell-wrap" data-label="SDL File Name" headers="d149117e85">Shadow_Task__c</td>
            </tr>
          </tbody></table>
3. Use Data Loader to import the data in the CSV file into your target (Education Cloud) org.

SEE ALSO:

- [Data Loader](https://help.salesforce.com/s/articleview?id=sf.data_loader.htm&type=5)