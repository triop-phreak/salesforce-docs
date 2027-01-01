---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32543afb308a39a049b44f745b51f62e79876ff4ce62d95676ec31380329c8ec
title: Set Up Search Experiences for Recruiters and Job Seekers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_set_up_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_set_up_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 044e25ecf67a1330c33ea7e484840f39f287314a30c30ef714c798c7fb38c103
description: On the Talent Recruitment Management app, enable recruiters to search for job applications that match specific hiring criteria. And on your career site, enable job seekers to search for job postings that match their preferences. Design the search experiences by using the Criteria-Based Search and Filter framework in Public Sector.
products:
  - Public Sector
release: "264"
---
# Set Up Search Experiences for Recruiters and Job Seekers

On the Talent Recruitment Management app, enable recruiters to search for job applications that match specific hiring criteria. And on your career site, enable job seekers to search for job postings that match their preferences. Design the search experiences by using the Criteria-Based Search and Filter framework in Public Sector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

The Criteria-Based Search and Filter framework gets data that matches a specified set of conditions from a searchable object. Users specify the search-and-filter criteria as values for searchable object fields, and the framework filters the searchable object records and gets the data from them. The search configuration determines the searchable object fields that are available to users to specify the criteria, and the fields from the matching records that are included in the search results.

To help you set up job application search with Criteria-Based Search and Filter, Public Sector provides these sample configurations and components.

- A searchable object: Job Application Searchable Field
- A Data Processing Engine definition template: Aggregate Job Application Details for Search
- A sample searchable object configuration: Job Application Searchable Object
- A sample search configuration: Job Application Search

To filter the applications related to a recruitment requisition, recruiters can use the Search action on the Application Form Relations related list on the recruitment requisition’s record page. The Criteria-Based Search and Filter component that recruiters see is configured to use the Job Application Search configuration.

For job posting search, Public Sector provides these sample configurations and components.

- A searchable object: Job Posting Searchable Field
- A Data Processing Engine definition template: Aggregate Job Posting Details for Search
- A sample searchable object configuration: Job Posting Searchable Object
- A sample search configuration: Job Posting Search

Job seekers can access the Criteria-Based Search and Filter component on the home page of the Applicant Site for Recruitment Experience Cloud site template. The component is configured to use the Job Posting Search configuration.

- **[Search Configurations and Components](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_search_configuration_components.htm&release=264.0.0&type=5)**  
    Review and customize the sample configurations and components as required, or use them as reference to create your configurations.
- **[Considerations for Job Application and Job Posting Search](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_search_considerations.htm&release=264.0.0&type=5)**  
    Effectively set up job application search and job posting search by using Criteria-Based Search and Filter.
- **[Consolidate Job Application Data and Job Opening Data in Searchable Objects](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_consolidate_data_for_search.htm&release=264.0.0&type=5)**  
    Set up Data Processing Engine definitions to collate job application data in the Job Application Searchable Field object and to collate the job opening data in the Job Posting Searchable Field object.
- **[Map Your Job Application Search Configuration to the Search Action](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_configure_search_custom_setting.htm&release=264.0.0&type=5)**  
    The Search action on the Application Form Relations related list starts the search experience for the Job Application Search configuration. If you created your own search configuration, configure the Search action to use your configuration by updating the Job Application Search custom setting.

#### See Also

- [Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter.htm&type=5&language=en_US)