---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8278ec76af69e2cbbc6a45050c5f1881684d3bf85588a98c0f36fcf84c1f750
title: Create Supporting Records for Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_supporting_records_for_applications.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_supporting_records_for_applications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df1d970bd0ba58347b998104018c8a8322876b4538285ed7c700f30453cc89cc
description: Create the required records for the application process in Education Cloud.
products:
  - Education
release: "264"
---
# Create Supporting Records for Applications

Create the required records for the application process in Education Cloud.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To create records in Education Cloud: | Education Cloud Full Access |

## Create Application Timeline Records

Create application timeline records to represent each distinct timeline on which you accept applications.

1. From the App Launcher, find and select **Application Timelines**.
2. Click **New**.
3. Enter a name for the application timeline, such as Spring 2024.
4. Select **Admissions** as the application timeline type.
5. Enter additional information, and then save your changes.
    
    The **Application Close Date Time** and **Application Close Date** fields both set a deadline for applications. The **Application Close Date Time** field includes a time and displays the deadline in the applicant's local timezone. The **Application Close Date** field displays only a date. If both fields have values, the portal displays the **Application Close Date Time** value. To prevent late submissions, you can create a validation rule on the application object.

## Create Program Term Application Timeline (PTAT) Records

Create a record that represents the learning program, academic term, and application timeline associated with an application. When you create an application, you assign a program term application timeline record to the action plan template for the application. Active PTATs also determine which programs and timelines appear in the New Application window.

1. From the App Launcher, find and select **Program Term Application Timelines**.
2. Click **New**.
3. Find and select the learning program, application timeline, academic term, and action plan template version that are associated with this program term application timeline.
4. Save your changes.

## Create Account Record Types

When applicants enter their educational history and other transferable prior learning experience, they can identify the secondary schools and colleges that they've attended, and also their employment or military experience. To support this information, create record types for Secondary School, College, Business, and Military accounts. See [Create Record Types](https://help.salesforce.com/s/articleview?id=platform.creating_record_types.htm&type=5).

## Create Party Role Relationships

Applicants provide information about their guardians and siblings. They also provide the names of the people who have written letters of recommendation. To identify the relationship between all of these individuals, create these party role relationships.

 
| Role Name | Related role Name |
| --- | --- |
| Guardian | Child |
| Sibling | Sibling |
| Recommender | Applicant |

1. From the App Launcher, find and select **Party Role Relationships**.
2. Click **New**.
3. Enter the Role Name. For example, enter Guardian.
4. Enter the Related Role Name. For example, enter Child.
5. For Relationship Object Name, select **Contact Contact Relationship**.
6. Save your changes, and repeat to create party role relationships for siblings and recommenders.

## Create Examinations

So that applicants can provide standardized test scores, create examinations records for SAT, ACT, and Other.

1. From the App Launcher, find and select **Examinations**.
2. Click **New**.
3. Enter a name for the examination. For example, enter SAT.
4. Save your changes, and repeat to create examinations for ACT and Other.

## Create Geo Countries

Create the geo country records for the countries where the applicants reside. The application form uses these records for the Geography and Nationality fields.

1. From the App Launcher, find and select **Geo Countries**.
2. Click **New**.
3. Enter the two-character alphabetic ISO code for the country.
    
    For a list of supported ISO codes, see [Standard Countries and Territories for Address Picklists](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklists_standard_countries.htm&language=en_US).
4. Save your changes, and repeat to create records for all of the geo countries that your institution supports.

## Create Document Checklist Item Document Types

Create document types for the essays, transcripts, or other documents that you want applicants to submit. See [Set Up a Document Type](https://help.salesforce.com/s/articleview?id=ind.admin_document_automation_doc_types.htm&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note There are no additional sharing settings or rules required for document types. You can add them in Setup.

## Automatically Create Contact Profile Records

The application form automatically populates fields with information that an applicant has previously shared with your institution. To make sure that the autofill feature works properly, applicants need a contact profile record. Automate this process by using a flow. See [Build a Flow](https://help.salesforce.com/s/articleview?id=platform.flow_build.htm&type=5).