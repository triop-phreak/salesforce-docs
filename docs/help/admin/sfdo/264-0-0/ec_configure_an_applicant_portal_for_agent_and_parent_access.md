---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28f29c1402106eaf42a7b282ec896d6569446bd9e7e79127e69ccdac3323693f
title: Configure an Applicant Portal for Third-Party Representatives
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_configure_an_applicant_portal_for_agent_and_parent_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_an_applicant_portal_for_agent_and_parent_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca7c004f34e198a9da07dde232a85f8ad64c578d8d52a1e49f06b7ff9cd91d0f
description: Use Omnistudio components to set up an applicant portal for parents, guardians, and commissioned agents to apply on behalf of students.
products:
  - Education
release: "264"
---
# Configure an Applicant Portal for Third-Party Representatives

Use Omnistudio components to set up an applicant portal for parents, guardians, and commissioned agents to apply on behalf of students.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147932e74">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147932e77">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d147932e74 ">To configure an applicant portal for third-party access:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d147932e77 ">
            <p>Education Cloud Full Access</p>
            <p>AND</p>
            <p>Create and Set Up
              Experiences</p>
            <p>AND</p>
            <p>View Setup and Configuration</p>
            <p>AND</p>
            <p>Omnistudio
              Admin</p>
            <p>AND</p>
            <p>Omnistudio User</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Be a member of the site AND
              View Setup and Configuration AND an experience admin, publisher, or builder in that
              site</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note If you currently have a portal for applicants to apply for themselves, create another portal and configure it for third-party access.

## Who Is a Third Party?

A third-party user is someone who submits an application on behalf of an applicant. Here are some examples of a third-party user.

- Parents
- Guardians
- Caregivers
- External commissioned agents

Create a sharing set for third parties so they have access to the required records.

## Security Considerations for Educational Institutions

If your institution is subject to the Family Educational Rights and Privacy Act (FERPA) requirements, consider those requirements as part of your security model. Make sure to account for the protection of Personally Identifiable Information (PII) in the education records of students. If your institution is a HIPAA-covered organization and is subject to the HIPAA requirements, consider those requirements as part of your security model. Make sure that you account for the protection of Protected Health Information (PHI) maintained outside of FERPA education records.

To secure your sensitive data, implement a host of security features available with Salesforce. Here are a few examples.

- Set your org-wide default sharing settings to Private, which is the most restrictive access possible.
- Identify the data access requirements for the users in your various departments. Create profiles for the roles in those areas, and permission sets to grant permissions to roles or individual users.
- Create a role hierarchy to give users the same level of access to the records owned by or shared with the users below them in the hierarchy.
- Set field-level security to control who can access and edit certain fields on specific records.
- Create sharing rules to open up record access to other users besides the record owners.
- Set up authentication and authorization methods to control who sees what data, when they see the data, and from which locations and devices they can access the data.

Every institution has unique privacy policies and regulatory requirements. We encourage you to consult with your security, legal, and regulatory specialists to use unique Salesforce configurations in combination with other information systems.

## Customize the Applicant Portal Home Page

Update the Home page of your applicant portal so that third parties can enter information for the students that they represent and submit applications.

![Experience Cloud site applicant portal set up for third-party access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_application_third_party.png)

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Next to your learner portal site, click **Builder**.
3. On the Home page, click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_expcloud_components.png), and then drag the **Flexcard** component to just above Start My Application in the Content area.
    1. For Flexcard Name, select **EDUAdmissionsNoStudentData**.
    2. For Exposed Attributes, enter {"ApiPageName": "Students\_\_c"}.
4. Preview and publish your site.

## Create and Configure a Students Page

Add a page to your applicant portal where parents, guardians, and agents can manage the students that they represent. When a third party adds a student, the system creates Account Contact Relationship records to support the sharing application information.

![Students page on applicant portal for third-party access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_application_students_page.png)

1. In Experience Builder for your site, click ![Page Properties icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_exp_cloud_page_properties.png), and then click **New Page**.
2. Select **Standard Page**.
3. Select **2 columns, 2:1 ratio**, and then click **Next**.
4. For Name, enter Students.
    
    The URL field fills automatically.
5. For API Name, enter Students.
6. Click **Create**.
7. Click the menu bar, and then click **Edit Default Navigation**.
8. Click **Add Menu Item**, and then specify these values.
    1. For Name, enter Students.
    2. For Type, select **Site Page**.
    3. For Page, select **Students**.
9. Save your changes.
10. On the Students page, click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_expcloud_components.png).
11. Drag the **Rich Content Editor** component to the Content Header area.
12. Click **Edit Content**, and enter Students. Apply any additional formatting that you want.
13. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_expcloud_components.png), and then drag the **Flexcard** component to just below the Content Header section.
14. For Flexcard Name, select **EDUAdmissionsNewStudentButton**.
15. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_expcloud_components.png), and then drag the **Flexcard** component to the Content section.
16. For Flexcard Name, select **EDUAdmissionsMyStudents**.
17. Preview and publish your site.

## Update Omnistudio Data Mapper for Third-Party Access

To connect a third party with the student that they're adding data for, create a separate cloned version of the EDUAdmissionsGetLoggedInUserPersonAccount Data Mapper for third-party access.

1. From the App Launcher, find and select **Omnistudio Data Mappers**.
2. Click your cloned version of the EDUAdmissionsGetLoggedInUserPersonAccount Data Mapper.
3. For Account, set up the filter to **Id=**Contact:AccountId.
4. Click **Add Extract Step**.
5. For Select an Option, select **Contact**.
6. For Extract Output Path, enter Contact.
7. Set up the filter to **Id=**CurrentUser:ContactId.
8. Drag the Contact step above the Account step.
9. Click **Output**.
10. For Account:PersonContactId, click **Edit**.
11. For Extract JSON Path, select **Contact:Id**.

## Update Integration Procedure for Third-Party Access

To reference the Data Mapper for third parties, update the Integration Procedure for processing and saving student application data submitted by a third party.

1. From the App Launcher, find and select **Integration Procedures**.
2. Click your cloned version of the EDUAdmissions/CreateMyStudents integration procedure.
3. Click **GetUserInfo**.
4. For Data Mapper Name, select your cloned version of the EDUAdmissionsGetLoggedInUserPersonAccount Data Mapper for third parties.
5. From LoopStudents, select **CreateUserToStudentAccountCCR**.
6. In the Additional Input section, for ContactId, replace the formula with \=%GetUserInfo:Account:ContactId%.
7. From LoopStudents, select **CreateUserToStudentAccountACR**.
8. In the Additional Input section, for AccountId, replace the formula with \=%GetUserInfo:Account:Id%.
9. Click **CreateUserConstituentRole**.
10. In the Additional Input section, for PersonId, replace the formula with \=%GetUserInfo:Account:Id%.