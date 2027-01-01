---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28c4a0448a2c8d1a7c9a2f172cb6ceeafecae8587c4a09c410564469318ab629
title: Application
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_application.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_application.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b43843b5cc1b43464668b8d40eb6a24e799b9bfb8c4d1f3e0df2b3e00d4f28bf
description: Application stores information about a student's application to an educational institution or program.
products:
  - Education
release: "264"
---
# Application

Application stores information about a student's application to an educational institution or program.

- **[Sample Uses for Application](https://help.salesforce.com/s/articleView?id=sfdo.eda_application.htm&release=264.0.0&type=5)**  
    Track information about a prospective student's application to your institution, from submittal through decision. Generate reports to see the characteristics of your applicant pool.
- **[Configure Application](https://help.salesforce.com/s/articleView?id=sfdo.eda_application.htm&release=264.0.0&type=5)**  
    Consider these updates, depending on which version of Education Data Architecture you originally installed.
- **[Create an Application Record](https://help.salesforce.com/s/articleView?id=sfdo.eda_application.htm&release=264.0.0&type=5)**  
    Before you create an Application, you must set up an Account that you can relate it. For example, an Account that represents the entire school or a program within a school.

## Sample Uses for Application

Track information about a prospective student's application to your institution, from submittal through decision. Generate reports to see the characteristics of your applicant pool.

Let's look at some possible uses for the Application object.

- University—Identify the academic program or major and the type of program (for example, graduate or undergraduate) an applicant has applied to.
- K-12—Identify the person preparing the application and that person's relationship to the student.
- Any educational institution—Determine an application's status (for example, Incomplete, In Review, Waitlist, etc.) and track important milestones.

## Configure Application

Consider these updates, depending on which version of Education Data Architecture you originally installed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32459e127">If Installed Before Version</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32459e130">Configuration Task</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d32459e127 ">
                <p style="margin-bottom:0;">
                  <span>1.91</span>

                </p>
              </td>

              <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d32459e130 ">
                <p style="margin-bottom:0;">To implement the newly added Application object, customize the Application page layout, related lists, and list views, if needed. For more information, see&nbsp;<a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_display_cust_obj_post_rel.htm" target="_blank">Display a New Custom Object After a Product Release</a>.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d32459e127 ">
                <p style="margin-bottom:0;">
                  <span>1.94</span>

                </p>
              </td>

              <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d32459e130 ">
                <p style="margin-bottom:0;">Add the Admit with Conditions picklist value, to the Application Status field on Application.&nbsp;For information, see&nbsp;<a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_display_cust_obj_post_rel.htm" target="_blank">Add Custom Fields and Picklist Values</a>.&nbsp;</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d32459e127 ">

              </td>

              <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d32459e130 ">
                <ul>
                  <li>If needed, create a K-12 All Applications list view with this configuration.<ul>
                      <li>
                        <p>Sharing Settings: All users can see this list view </p>
                      </li>
                      <li>
                        <p> Filter by Owner: All attributes </p>
                      </li>
                      <li>
                        <p>Filter by Owner: All attributes Display order: Application Name, Applicant, Applying To, Term, Application Type, Application Status, Application Date, Application Decision Date, Applicant Decision Date, Preparer. See&nbsp;​​<a href="https://help.salesforce.com/articleview?id=customviews_lex.htm&amp;type=5" target="_blank">Create or Clone a List View</a>. </p>
                      </li>
                    </ul>

                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d32459e127 ">
                <span>1.103</span>

              </td>

              <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d32459e130 ">To track the date applicants initially created their applications, add the Initial Creation Date field to the Application page layout. Learn about updating page layouts in <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_display_cust_obj_post_rel.htm" target="_blank">Display a New Custom Object After a Product Release</a>.</td>

            </tr>
            <tr class="">
              <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d32459e127 ">
                <span>1.116</span>

              </td>

              <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d32459e130 ">Add these fields to the EDA Application Layout, as needed: Open Date and Due Date. For more information, see <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_display_cust_obj_post_rel.htm" target="_blank">Display a New Custom Object After a Product Release</a>.</td>

            </tr>
            <tr class="">
              <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d32459e127 ">
                <span>1.117</span>

              </td>

              <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d32459e130 ">
                <ul>
                  <li>Add the Started picklist value to the EDA Application Layout, as needed. For more information, see <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_add_custom_picklist_values.htm" target="_blank">Add Custom Fields and Picklist Values</a>.</li>

                  <li>
                    <p>If you started with a version of EDA before 1.117 and want to make the Application setting visible in EDA Settings, grant Apex class access to ApplicationSettingsController for all profiles and permission sets as needed. For more information, see <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_enable_eda_apex_class_access.htm" target="_blank">Enable EDA Apex Class Access</a>.</p>
                  </li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

## Create an Application Record

Before you create an Application, you must set up an Account that you can relate it. For example, an Account that represents the entire school or a program within a school.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_tip.png)

Tip As a next step, create Test records to track the tests this applicant has completed and Test Score records to track the results. See [Test](https://help.salesforce.com/s/articleview?id=sfdo.eda_test.htm).

1. If the Contact record has an Applications related list, click **New** in the related list. If not, from the App Launcher, find and select **Applications**, and click **New**.
2. (K-12 only) In most cases, you're creating an Application for a student, so on the New Application page, click **Student**, then click **Next**.
3. In the Contact field, select an existing Contact or click **New Contact**.
4. Enter all relevant details for your new Contact, but _leave the Account Name field blank_ to ensure that the required Administrative or Household Account is created. Click **Save**.
5. Enter all relevant Application details and specify the academic program or major the applicant is applying to. For example, you might choose an Account that has an Educational Institution, Academic Program, or custom record type. Fill in optional fields as needed.
6. Click **Save**. Or, if you're creating multiple Application records, click **Save & New**.