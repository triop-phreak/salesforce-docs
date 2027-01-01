---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fffa76b972be06572e3d4f5a158bcb161fb74f083a71a87eb11deb223f0f027
title: Set Up Your Application Stages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_your_application_stages.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_application_stages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e80736111d3179f2669c20f2bddde412c4a35d565ff94f4e3be1ada9bbd160bd
description: Create application stage definition records to represent the different stages of your application, and copy and use Education Cloud Omniscripts and Flexcards to collect and show applicant information.
products:
  - Education
release: "264"
---
# Set Up Your Application Stages

Create application stage definition records to represent the different stages of your application, and copy and use Education Cloud Omniscripts and Flexcards to collect and show applicant information.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

Watch the video to see how to define your application stages.

If you aren’t able to watch the view in full screen, open the video on a new tab: [Create Applications with Salesforce for Education: Define Application Stages](https://salesforce.vidyard.com/watch/ouUzgz15QqUtRyphKBEBfw).

- **[Define Your Application Stages](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_application_stages.htm&release=264.0.0&type=5)**  
    Create application stage definition records to represent the different stages of your application.
- **[Create and Activate Versions of Omnistudio Components](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_application_stages.htm&release=264.0.0&type=5)**  
    Copy and use Education Cloud Flexcards and Omniscripts to show and collect applicant information.

## Define Your Application Stages

Create application stage definition records to represent the different stages of your application.

 
| User Permissions Needed |   |
| --- | --- |
| To define application stages: | Education Cloud Full Access |

1. From the App Launcher, find and select **Application Stage Definitions**.
2. Click **New**.
3. Enter a name for the application stage definition, such as Profile Stage.
4. Select the name of the owner of the application stage definition.
5. If needed, enter a description for the application stage definition.
6. Select **Recruitment and Admissions** as the type.
7. Save your changes.

## Create and Activate Versions of Omnistudio Components

Copy and use Education Cloud Flexcards and Omniscripts to show and collect applicant information.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108046e205">User Permissions Needed</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108046e208">&nbsp;</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108046e205 ">To create and activate versions of Omnistudio components:</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d108046e208 ">
                <p>Education Cloud Full Access </p>
                <p>AND</p>
                <p> OmniStudio Admin </p>
                <p style="margin-bottom:0;">AND</p>
                <p style="margin-bottom:0;">
                  OmniStudio User</p>
              </td>

            </tr>
          </tbody>
        </table>

### Make Versions of Flexcards

Create your own versions of the Flexcards that you want to use to show applicant information to application reviewers.

1. From the App Launcher, find and select **Flexcards**.
2. Select the Flexcard that corresponds to your application stage definition.
    
    For example, EDUAdmissionsProfileSection.
3. Select the version that you want to copy.
4. Click **Clone**.
5. Update the name.
    
    If necessary, update other attributes.
6. Save your changes and click **Activate**.
7. Similarly, clone and activate each Flexcard that you want to use in your application.

### Make Versions of Omniscripts

Create your own versions of the Omniscripts that you want to use to collect applicant information in your application.

1. From the App Launcher, find and select **OmniScripts**.
2. Select the Omniscript that corresponds to your application stage definition.
    
    For example, select the Omniscript named NewSecondaryEducationSection, with the type EDUAdmissions.
3. Click the version that you want to copy.
4. Click **New Version**.
5. If necessary, update the embedded Flexcards with the cloned versions.
    
    1. Expand a **Step** element. For example, Secondary or High School Education.
    2. Click the **Custom LWC** component. For example, KnownSecondaryEducationCard.
    3. In Custom LWC Properties, enter the name of your cloned Flexcard.
6. Click **Activate**.
7. Similarly, create a version for each Omniscript that you want to use in your application.

See Also:

- [Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&type=5&language=en_US)
- [Use Omnistudio with Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_considerations_for_using_omnistudio_with_education_cloud.htm&release=264.0.0&type=5 "Get prepared to use Omnistudio with Education Cloud.")