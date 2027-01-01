---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cc591c0bcb9527e5655e66f5e3ea5a22b63be0591369541606d28fb480b1a29
title: Create a Mentoring Benefit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_a_mentoring_benefit.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_a_mentoring_benefit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94139225fa9d00df88378abf4b561cffb66915a3a7a1d602e8a4498e16ee1ae5
description: Set up benefits for your mentoring program.
products:
  - Education
release: "264"
---
# Create a Mentoring Benefit

Set up benefits for your mentoring program.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To create Mentoring benefits: | Education Cloud Full Access |

![A screenshot showing a benefit record for a mentoring benefit of Networking.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_mentoring_benefit.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Add the Register as a Provider and Omni Process fields to the Benefit page layout. See [Page Layouts](https://help.salesforce.com/s/articleview?id=platform.customize_layout.htm&type=5).

1. From the App Launcher, search for and select **Benefits**.
2. Click **New**.
3. Enter a name and description for the benefit.
4. To allow a user to register as a benefit provider on an Experience Cloud site, select **Register as Provider**.
5. If you're adding an assessment, for OmniProcess, find and select the name of your assessment OmniScript.
6. Select the program that this benefit applies to.
7. Select a benefit type for the benefit. For example, select **Mentoring**.
8. To make this benefit available to users, select **Active**.
9. For Enrollment Count, enter the number of instances for the benefit.
    
    For example, if you're measuring by individual sessions, enter the total number of sessions that this benefit covers.
10. In Benefit Disbursement Field Set, enter the API name of the field set that contains benefit-specific fields on the Benefit Disbursement object.
    
    These field sets allow program managers to view additional fields from the field set when they track participant attendance.
11. Find and select the unit of measure for the benefit.
    
    Examples include hours, sessions, semesters, or whatever works for your institution.
12. Select the status of the benefit.
13. In Benefit Manager, find and select the person who oversees this benefit.
14. Enter a start date and time, and an end date and time, for the benefit.
15. In Minimum Benefit Amount, enter the lowest number of instances that satisfy the benefit.
16. In Maximum Benefit Amount, enter the highest number of instances that are allowed for this benefit.
17. Find and select the goal definition that outlines the hierarchy of goals for the mentoring benefit.
    
    For example, if the mentoring benefit is Skills Development, the goal definition can show the top desired skill along with the intermediate skills that are required to attain that top skill.
18. Save your changes.

See Also:

- [Create Programs, Benefit Types, and Benefits](https://help.salesforce.com/s/articleview?id=ind.prog_case_mgmt_prog_mgmt_create_programs_benefits.htm&type=5)