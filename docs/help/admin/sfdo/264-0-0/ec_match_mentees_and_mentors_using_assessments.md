---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aab2bce3f8da88dafd7cffb0eaf9aeed9051efe4de5542871197d9801c28a84f
title: Match Mentees and Mentors Using Assessments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_match_mentees_and_mentors_using_assessments.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_match_mentees_and_mentors_using_assessments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddd5d869fcb5885b99ffd2b3c9e8fca56dda064fae0c5dda2fb1c8a11dbda0ae
description: Create assessments to help facilitators match mentees with mentors.
products:
  - Education
release: "264"
---
# Match Mentees and Mentors Using Assessments

Create assessments to help facilitators match mentees with mentors.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To create assessment questions: | Education Cloud Full Access |

Add an assessment with predefined questions that appear in the portal when a mentor or mentee enrolls in the mentoring program. Automation saves submitted responses as records related to the program enrollment. Mentoring facilitators review the responses to understand the mentee's needs and what mentors can provide, and then make a mutually beneficial match. Create separate assessments for mentors and mentees.

## Create an Assessment

1. From the App Launcher, find and select **Assessment Questions**.
2. Click **Select Questions**.
3. On the Create Form page, under Omni Script Details, enter a name.
4. Select the language.
5. Enter a type and subtype.
    
    The type and subtype are used to specify the criteria when creating sharing rules for Omni Process.
6. Under New Omniscript, click the Edit step icon, and enter a name for the step. Add more steps, if necessary.
7. To find questions, use the search field and filters, and then drag the selected questions to the appropriate step.
8. Click **Build Omniscript**.
9. On the new Omniscript page, in the Build panel, drag Integration Procedure Action to the list of Omniscript elements.
10. Under Integration Procedure Action Properties, enter a name.
11. Enter the Integration Procedure for your assessment.
    
    1. For a mentee assessment, enter EDUProgramMgmt\_EnrollInProgram.
    2. For a mentor assessment, enter Mentoring/EnrollInPgm.
12. Activate the integration procedure.
    
    1. From the App Launcher, find and select **Omnistudio Integration Procedures**.
    2. Expand your integration procedure, and select the version that you want to activate.
    3. To add or change the checks, customize the integration procedure.
    4. In the Structure panel, click **Procedure Configuration**.
    5. Click **Activate Version**.
13. On the Build tab, drag Navigate Action to the list of Omniscript elements.
14. Under Navigate Action Properties, enter a name.
15. Enter an Object API name.
    
    1. For a mentee assessment, enter ProgramEnrollment.
    2. For a mentor assessment, enter ProviderOffering.
16. Enter a Record ID.
    
    1. For a mentee assessment, enter %programEnrollmentId%.
    2. For a mentor assessment, enter %providerOfferingId%.
17. Click **Activate Version** and then click **Done**.