---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f73e0a39ab83e9343fc44cc6fa93a594ce1acaf0064e2f119c580e6443cd80e
title: Configure a Document Schema for Resumes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_configure_document_schema_for_resume.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_configure_document_schema_for_resume.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2aa3d0e34b8f92404db8cc3280e253ce2a0f15dfac55ebfa9d48f76589bde235
description: Create a document schema configuration that defines the fields and tables Unstructured Document Processing extracts from applicant resumes.
products:
  - Public Sector
release: "264"
---
# Configure a Document Schema for Resumes

Create a document schema configuration that defines the fields and tables Unstructured Document Processing extracts from applicant resumes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

The document schema configuration defines the fields and tables that Unstructured Document Processing extracts from uploaded resumes. Add the independent fields and resume data tables described here before you save the configuration.

For each field, enter a Name and an API Name, select a Field Type, and optionally add Prompt Instructions to guide the AI extraction. Field Type doesn't include a date option, so use String for dates.

Independent Fields   
| Field Name | Field Type | Prompt Instructions |
| --- | --- | --- |
| First Name | String | Extract the first name of the applicant from the resume. |
| Last Name | String | Extract the last name of the applicant from the resume. |
| Date Of Birth | String | Extract the date of birth of the applicant from the resume. Format: MM-DD-YYYY. |
| Phone | String | Extract the phone number of the applicant from the resume. |
| Email | String | Extract the email of the applicant from the resume. |
| Address | String | Extract the address of the applicant from the resume. Address should be without the city, state, country, or zip code information. |
| City | String | Extract the current city of the applicant from the resume. |
| State | String | Extract the current state that the applicant is residing in from the resume. |
| Zip Code | String | Extract the current zip or postal code where the applicant is residing from the resume. |
| Country | String | Extract the current country where the applicant is residing from the resume. |
| Gender | String | Extract the gender of the applicant from the resume. |
| IdentifierType | String | Extract the identification type of the applicant from the resume. |
| IdentificationNumber | String | Extract the identification number of the applicant from the resume. |
| Permanent Address | String | Extract the permanent address of the applicant from the resume. Address should be without the city, state, country, or zip code information. |
| Permanent City | String | Extract the permanent city of the applicant from the resume. |
| Permanent State | String | Extract the permanent state of the applicant from the resume. |
| Permanent Zip Code | String | Extract the permanent zip or postal code of the applicant from the resume. |
| Permanent Country | String | Extract the permanent country of the applicant from the resume. |

Resume data tables. For each table, add the columns listed.

Education Table   
| Column Name | Field Type | Prompt Instructions |
| --- | --- | --- |
| Education Level | String | Extract the education level of the applicant from the resume. |
| Institution | String | Extract the institution of the applicant from the resume. |
| Degree | String | Extract the degree achieved by the applicant from the institution from the resume. |
| Institution Address | String | Extract the address of the institution from the resume without city, state, country, or zip code information. |
| Institution State | String | Extract the state of the institution from the resume. |
| Institution Country | String | Extract the country of the institution from the resume. |
| Institution City | String | Extract the city of the institution from the resume. |
| Institution Zip | String | Extract the zip or postal code of the institution from the resume. |
| Start Date | String | Extract the date when the degree was started in the institution by the applicant from the resume. Format: MM-DD-YYYY. |
| Graduation Date | String | Extract the date of the completion of degree from the institution from the resume. Format: MM-DD-YYYY. |

Experience Table   
| Column Name | Field Type | Prompt Instructions |
| --- | --- | --- |
| Employer | String | Extract the name of the employer that the applicant worked with from the resume. |
| Job Title | String | Extract the job title of the applicant from the resume. |
| Employer Address | String | Extract the address of the employer from the resume for this job title, without the city, state, country, or zip code details. |
| Employer State | String | Extract the state of the employer for this job title. |
| Employer City | String | Extract the city of the employer for this job title. |
| Employer Country | String | Extract the country of the employer for this job title. |
| Employer Zip | String | Extract the zip or postal code of the employer for this job title. |
| Employer Phone | String | Extract the phone number of the employer from the resume. |
| Job Start Date | String | Extract the date when this job title was started by the applicant. Format: MM-DD-YYYY. |
| Job End Date | String | Extract the date when the applicant ended this job title from the resume. Format: MM-DD-YYYY. |
| Weekly Hour Count | Number | Extract the weekly hour count worked for this job title from the resume. |
| Annual Income | Number | Extract the annual income or salary for this job title from the resume. |
| Responsibilities | String | Extract the responsibilities and accomplishments of the applicant with this job title from the resume. |

Competency Table   
| Column Name | Field Type | Prompt Instructions |
| --- | --- | --- |
| Competency Name | String | Extract the competency name for the applicant from the resume. |
| Effective Start Date | String | Extract the effective start date for this competency from the resume. Format: MM-DD-YYYY. |
| Effective End Date | String | Extract the effective end date for this competency from the resume. Format: MM-DD-YYYY. |
| Proficiency Level | String | Extract the proficiency level of the applicant for this skill. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note A schema supports a maximum of 50 fields per root object or table and 100 fields total in the schema tree.

1. From the App Launcher, find and open **Data Cloud**.
2. Locate the **More** dropdown, and select **Process Content**, and then select **Document AI**.
3. Click **New**.
4. Select **Without a Source Object**, select **Create Manually**, and then click **Next**.
5. On the Fields tab, click **Add Field**. Enter a Name and an API Name, select a Field Type, and enter Prompt Instructions for each field listed in the independent fields table.
6. On the Tables tab, click **Add Table** to add a table for each group of repeating resume information (Education, Experience, Competency), and add the columns for each table.
    
    For each table, set the Category to Other and enter the Prompt Instructions listed in the table descriptions.
7. Click **Save**.
8. In the Create a Document Schema Configuration modal, enter Resume as the Document Schema name, and click **Save Draft**.
    
    The configuration name must match the `idpConfigApiName` value in the resume upload component.
9. Click **Save**.