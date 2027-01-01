---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 719b422d85459524010be20ed0b4299f5aa6b7555cd19207397aa033e209279d
title: Create an Intake Assessment for a Support Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_an_intake_assessment_for_a_support_program.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_an_intake_assessment_for_a_support_program.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7ecfc01b2fc4a9457e3bc9d76b36d8326cff718bef3add34b88527854d1bf33
description: Create an Omni Process that shows assessment questions and captures responses when learners enroll in a program.
products:
  - Education
release: "264"
---
# Create an Intake Assessment for a Support Program

Create an Omni Process that shows assessment questions and captures responses when learners enroll in a program.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8443e81">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8443e84">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8443e81 ">To create assessments:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d8443e84 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p>OmniStudio Admin </p>
              <p>AND
              </p>
              <p>OmniStudio Designer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio Runtime </p>
            </td>

          </tr>
        </tbody>
      </table>

## Create an Omniscript Assessment Form

1. From the App Launcher, find and select **Assessment Questions**.
2. Click **Select Questions**.
3. On the Create Form page, under Omni Script Details, enter a name.
4. Select the language.
5. Enter a type and subtype. The type and subtype are used to specify the criteria when you create sharing rules for Omni Process in step 3.
6. Under New Omni Script, click the **Edit step** icon and enter a name for the step. Add more steps if necessary.
7. To find questions, use the search field and filters, and then drag selected questions to the appropriate step.

## Build the Omniscript

1. Click **Build Omniscript**.
2. In the Build panel, find and drag **Integration Procedure Action** to the list of Omniscript elements.
3. Enter a name for Integration Procedure Action Properties.
4. Enter EDUProgramMgmt\_EnrollInProgram for Integration Procedure.
5. Activate the integration procedure.
    1. From the App Launcher, find and select **Omnistudio Integration Procedures**.
    2. Expand **EDUProgramMgmt/EnrollInPgm**, and then select **EnrollInPgm (Version 1)**.
    3. To add or change the selections, customize the integration procedure.
    4. Click **Procedure Configuration**, and then click **Activate Version**.
6. On the Build tab, drag **Navigate Action** to the list of Omniscript elements.
7. Under Navigate Action Properties, enter a name.
8. In Object API Name, enter ProgramEnrollment.
9. In Record ID, enter %programEnrollmentId%.
10. Click **Activate Version** and then click **Done**.

## Create a Sharing Rule to Enable Access to the Omni Process

1. From Setup, in the Quick Find box, find and select **Sharing Settings** under Security.
2. In the Sharing Rules related list for Omniprocesses, click **New**.
3. Enter a label and name for the rule.
4. Under Select your rule type, select **Based on criteria**.
5. Under Select which records to be shared, add the criteria as shown:
    
      
    | Field | Operator | Value |
    | --- | --- | --- |
    | Designer Customization Type | equals | Discovery Framework |
    | Type | equals | _YourOmniscriptType_ |
    | Sub Type | equals | _YourOmniscriptSubtype_ |
6. Under Select the users to share with, select **Public Groups of All Customer Portal Users**.
7. Under Select the level of access for the users, select **Read Only**.
8. Save your changes.

## Provide Access to the Required Apex Class to Run Omniscripts

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles** under Users.
2. From the list of profiles, click **Customer Community Plus User**.
3. Under Enabled Apex Class Access, click **Edit**.
4. Under Available Apex Class, select **BusinessProcessDisplayController** and click **Add**.
5. Save your changes.