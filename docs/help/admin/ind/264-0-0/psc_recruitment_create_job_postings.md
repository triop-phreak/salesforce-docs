---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3dbab9d1fe9a3a029b7ad11a99848766a7e824dac870ded61345c4a043a1e32a
title: Create a Job Posting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_create_job_postings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_create_job_postings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf6fd6fdcbc3910ca8db6b9f386ce938b49ca8ed93da81852f89cfb97a8e7553
description: Create a job posting for an approved recruitment requisition. Add the overview, summary, and duties content that you want to include in the posting.
products:
  - Public Sector
release: "264"
---
# Create a Job Posting

Create a job posting for an approved recruitment requisition. Add the overview, summary, and duties content that you want to include in the posting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d122648e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122648e60 ">To create a job posting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122648e60 ">
              <p>Talent Recruitment Management Specialist Access</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio
                User</p>
            </td>

          </tr>
        </tbody>
      </table>

In Talent Recruitment Management, the recruitment posting record stores information about a job posting, such as the target portal and status. The recruitment content section records store the content that you want to include in the job posting. The recruitment posting content section records associate recruitment content sections with a recruitment posting. Use the Create Recruitment Posting guided flow to quickly add the information about a job posting and the content that you want to include in its sections, and then creates the required records for the job posting.

1. From the App Launcher, find and select **Talent Recruitment Management**.
2. From the app’s navigation menu, select **Recruitment Requisitions**.
3. Select the recruitment requisition that you want to create the job posting for.
4. On the Recruitment Postings related list, click **New Posting**.
5. Enter the details for the recruitment posting.
    
    1. Select the candidate source key based on where you want to publish the job posting.
    2. Select the posting type.
        
        If the job posting is for your career site, select **External**.
    3. Select the status of the recruitment posting.
    4. Select a start date for the job posting. If needed, select an end date.
        
        Make sure that the end date is after the start date.
    5. If needed, enter a description for the job posting.
    6. Click **Next**.
    
    The job posting can have three sections: Overview, Summary, and Duties. Next, select the content to be included in these sections.
6. For Section 1, select whether you want to use an existing section or create a new section.
7. To use an existing section, search for the section by its name and select it. Then, click **Next**.
8. For a new section, select whether you want to start with blank fields or with the fields from an existing section.
9. To start with fields from an existing section, search for the section by its name and select it.
    1. Update the name, type, and status of the section.
    2. Select the start and end dates for the section.
    3. Select the language of your content.
    4. Update the description.
    5. Add your content in the Notes area. Use rich-text formatting, and add images and links to external sources.
    6. Click **Next**.
10. To start with blank fields, add the details and content for the section.
    1. Add a name, type, status, and description for the section.
    2. Select the start and end dates for the section.
    3. Select the language of your content.
    4. Add your content in the Notes area. Use rich-text formatting, and add images and links to external sources.
    5. Click **Next**.
11. Repeat the steps for Section 2 and Section 3. Make sure that you create a section for each of these types: Overview, Summary, Duties.
12. Check the preview to make sure that your content reads and looks as intended.
13. Save your job posting.
14. To request the hiring manager’s approval, on the recruitment posting record page, click ![The Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/click_down_icon.png), and then select **Submit for Approval**.
    
    Make sure that the hiring manager has access to the recruitment posting, recruitment content sections, and the recruitment posting content sections for the job posting that you created. Your admin can help you with that.