---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86d6f67133b5dd9f392e5a344021e26e5c29dc2608b3d951f4ebe016ee55f89d
title: Set Up Mentoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_mentoring.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_mentoring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7802ee05abfdcab957a7861c9584843041baf06dbcd4ab4be31d8883c4dd6c62
description: Set up Mentoring in Education Cloud to provide and manage mentoring benefits and programs that connect learners with mentors based on shared interests and goals.
products:
  - Education
release: "264"
---
# Set Up Mentoring

Set up Mentoring in Education Cloud to provide and manage mentoring benefits and programs that connect learners with mentors based on shared interests and goals.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d150137e81">User Permission Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d150137e84">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150137e81 ">To enable and configure Mentoring:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d150137e84 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p>View Setup &amp;
                Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Enable Mentoring](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_mentoring.htm&release=264.0.0&type=5)**  
    Use Mentoring to create and manage mentoring programs, to strengthen relationships between mentors and mentees, and to assign benefits.
- **[Dependent Features for Mentoring](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_mentoring.htm&release=264.0.0&type=5)**  
    Enable features to get all functionalities of the Mentoring app.
- **[Set Up the Mentoring App Home Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_mentoring.htm&release=264.0.0&type=5)**  
    Use the Mentoring app home page to review mentoring information and manage mentor and mentee relationships.
- **[Update Page Layouts for Mentoring](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_mentoring.htm&release=264.0.0&type=5)**  
    Configure the benefit assignment and account record pages to be used with Mentoring.
- **[External Sharing Settings for Mentoring](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_mentoring.htm&release=264.0.0&type=5)**  
    The external sharing settings specified in your org-wide defaults apply to users with a Customer Community Plus license. See Set Your External Organization-Wide Sharing Defaults.

## Enable Mentoring

Use Mentoring to create and manage mentoring programs, to strengthen relationships between mentors and mentees, and to assign benefits.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)

Important You must enable Education Cloud before you can enable Mentoring. After you enable Mentoring, you can't disable it.

1. From Setup, in the Quick Find box, enter Education Cloud, and then select **Set Up Education Cloud**.
2. Turn on Mentoring.

## Dependent Features for Mentoring

Enable features to get all functionalities of the Mentoring app.

 
| Dependent Feature | How the feature helps |
| --- | --- |
| Discovery Framework | Create and manage assessments. |
| Interaction Summaries | Track meetings and sessions between mentors and mentees. |
| Program and Benefit Management | Create mentoring programs and assign benefits to users. |
| Record Alerts | Indicate what mentoring needs require attention now or soon. |
| Timeline | See a history of mentoring activities. |

See Also:

- [Set Up Common Features That Extend Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_common_features.htm&release=264.0.0&type=5 "Turn on features that support the capabilities your institution needs to streamline workflows, personalize engagement, and drive better outcomes.")

## Set Up the Mentoring App Home Page

Use the Mentoring app home page to review mentoring information and manage mentor and mentee relationships.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To set up the Mentoring app home page: | Education Cloud Full Access |

On the Mentoring home page, facilitators can see benefit assignments, benefit providers, and daily and upcoming tasks. They can also manage the assessments that are used for the mentoring program.

![Mentoring app home page layout with callouts for each section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_mentoring_home.png)

- See benefit assignment records that don't have a mentor assigned to the enrollee (1).
- See records for users who serve as mentors and the type of benefit that they provide to mentees (2).
- See the tasks that are due today. Click **View All** to see all tasks (3).
- Manage the assessments that are used to connect a mentee with a mentor (4).

Use Lightning App Builder to set up the Mentoring home page.

1. From the App Launcher, find and select **Mentoring**.
2. From Setup, find and select **Lightning App Builder**.
3. Click **New**.
4. Select **Home Page**, and then click **Next**.
5. In Label, enter Mentoring, and then click **Next**.
6. Click **Clone Salesforce Default Page**.
7. Select **Mentoring App Home Page**, and then click **Done**.
8. Make any additional configurations, and save your changes.

### Considerations for Benefit Assignments List Views

Enabling Mentoring creates the Unmatched Benefit Assignment list view for the Benefit Assignment object. This list view shows all benefit assignments where provider offering isn't specified. To include fields from the Benefit object, add that list view to the Mentoring home page and add filters to match your Mentoring benefits. If you delete the Unmatched Benefit Assignments list view and replace it with a different list view, the Mentoring app home page doesn't show a list view for benefit assignments.

If the list view gets deleted, create a list view and make sure that you set these parameters.

1. Set the API name to UnmatchedBenefitAssignments.
2. Make sure that all users can see the new list view.
3. For Filter by Owner, select **All Benefit Assignments**.
4. Add a filter.
    
    1. For field, select **Provider**.
    2. For operator, select **equals**.
    3. Leave the value unspecified.

See Also:

- [Create or Clone a List View in Lightning Experience](https://help.salesforce.com/s/articleview?id=xcloud.customviews_lex.htm&type=5)

## Update Page Layouts for Mentoring

Configure the benefit assignment and account record pages to be used with Mentoring.

### Create a Benefit Page Layout for Mentees

Create a page layout for the Benefit object to use in the mentee Experience Cloud site portal.

1. From Setup, in Object Manager, click **Benefit**.
2. Click **Page Layouts**, and then click **New**.
3. From Existing Page Layout, select **Benefit Layout**.
4. Enter a name, such as Mentee Benefit Layout.
5. Save your changes.
6. Click **Buttons**.
7. Remove all buttons from the page layout, and then save your changes.
8. Click **New Page Layout Assignment**, and then click **Edit**.
9. Select your mentee profile.
10. From Page Layout To Use, select your mentee benefit page layout, and then save your changes.

### Add Provider Field to the Benefit Assignment Page Layout

A mentoring facilitator can match a mentor and mentee by specifying the contact value for the provider field on the benefit assignment record page.

1. From Setup, in Object Manager, click **Benefit Assignment**.
2. Click **Page Layouts**, and then click **Benefit Assignment Layout**.
3. Click **Fields**, and then drag **Provider** to the Benefit & Enrollment Details section.
4. Save your changes.

### Update the Person Account Record Page

Add related lists that support Mentoring to the account record page.

1. From Setup, in Object Manager, click **Person Account**.
2. Click **Page Layouts**, and then click **Person Account Layout**.
3. Click **Related Lists**, and then add these related lists to the page layout.
    
    - Person Contact
    - Provider Offerings
    - Person Contact Program Enrollments
    - Program Enrollments
4. Save your changes.

## External Sharing Settings for Mentoring

The external sharing settings specified in your org-wide defaults apply to users with a Customer Community Plus license. See Set Your External Organization-Wide Sharing Defaults.

Update the external sharing settings for the objects that are used in the Mentoring app.

See Also:

 
| Object | Access Type |
| --- | --- |
| Action Plans | Private |
| Assessment | Private |
| Assessment Question | Public Read Only |
| Assessment Question Set | Public Read Only |
| Benefit Type | Public Read Only |
| Benefit Assignment | Private |
| Person Public Profile Preference Set | Private |
| Program | Public Read Only |
| Provider Offering | Private |
| Service Resource | Public Read Only |
| Unit of Measure | Public Read Only |

- [Set Your External Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleview?id=platform.security_owd_external_setting.htm&type=5)