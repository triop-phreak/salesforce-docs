---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c5092fa8a618cad11847e733019419878440611abec42f7f4720a22a45194cc
title: Set Up Data and Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_data_and_search_for_job_recommendation_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_data_and_search_for_job_recommendation_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9067237ecc3c3be23280c16d69ceede58f8141d369857c28274ada2505651b9a
description: Prepare your applicant profile data, configure the Einstein Search Retriever, and update the necessary flows and prompt templates.
products:
  - Public Sector
release: "264"
---
# Set Up Data and Search

Prepare your applicant profile data, configure the Einstein Search Retriever, and update the necessary flows and prompt templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Prepare Applicant Profile and Job Data

1. Confirm that relevant job data exists in objects like Recruitment Posting, Recruitment Requisition, Job Position, and Competency.
2. Ensure applicants have profiles created, preferably using the standard 'Create Profile' functionality on the Applicant Portal.
    
    Key objects include Party Profile, Party Profile Address (make sure that the 'Current' type is configured), Person Education, Person Employment, and Person Competency. Accurate and complete profile data is essential for relevant recommendations.

## Configure Einstein Search Retriever

1. Set up an Einstein Search Retriever for the Recruitment Posting object to allow the agent to find relevant jobs.
    
    Follow the detailed instructions in your data retriever setup documentation.
2. Ensure specific fields like **Id** and **Posting Keywords** are included in the Search Index and Retriever.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_important.png)
    
    Important Allow sufficient time for the data to be indexed after creating the retriever before testing the agent.

## Configure the Prompt Template

1. From Setup, in the Quick Find box, enter Prompt Templates, and select **Prompt Templates**.
2. Create a new version of the **Find Matching Recruitment Postings** prompt template.
3. Click **Insert Resources** > **Search** > **Configure Search**.
4. Remove the REPLACE\_RETRIEVER\_HERE placeholder.
5. Select the Retriever you configured in the 'Set up data and search' steps.
6. Set the **Search Text** input to use the Input:Keywords variable (select **Free Text** > **Keywords**).
7. Leave **Output Fields** blank.
8. Apply the changes and activate the new version.

## Configure the Job Recommendation Flow

1. From Setup, in the Quick Find box, enter Flows, and select **Flows**.
2. Open and create a new version of the **Get Recommended Job Positions** flow.
3. Find the constant named RecruitmentPostingBaseUrl.
4. Edit the constant's **Value** to match the base URL for recruitment postings on your specific Applicant Portal site.
    
    Example format: https://\[YourSiteDomain\].my.site.com/\[path\]/s/recruitmentposting/
    
    Replace \[YourSiteDomain\] and \[path\] with your site's specific values.
5. Save and activate the new flow version.