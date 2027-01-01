---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 248d10693c4f0b8110a831ab7f82e5e6da35033e15bb13583231993a7245c58b
title: Configure Criteria-Based Search and Filter to Show Search Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_configure_criteria_based_search_and_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_criteria_based_search_and_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1f04d8561fe67fab15b3eba79f32885aeef398f6f7a8bbcc947f6ff1d2b8cab
description: Configure Criteria-Based Search and Filter and make your Criteria-Based Search and Filter Lightning web component show search results in Campus and Program Finder on your Experience Cloud site.
products:
  - Education
release: "264"
---
# Configure Criteria-Based Search and Filter to Show Search Results

Configure Criteria-Based Search and Filter and make your Criteria-Based Search and Filter Lightning web component show search results in Campus and Program Finder on your Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Unlimited</strong>, <strong class="uicontrol">Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d168951e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d168951e74 ">To configure Criteria-Based Search and Filter:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d168951e74 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

1. [Enable Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_enable.htm&type=5&language=en_US).
2. [Configure the searchable object](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_object.htm&type=5&language=en_US).
    
    Create a search configuration for the Educational Institution Searchable Profile object. Use these recommended fields and values for your configuration. These recommendations are based on common recruitment and admissions use cases. Include or remove fields to suit your institution’s needs.
    
    For Basic Details, enter these values.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d168951e119-option">Field</th>

            <th style="vertical-align:bottom;text-align:left;" id="d168951e119-desc">Value</th>
          </tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d168951e119-option" id="d168951e132">Name</th>

            <td style="vertical-align:top;" headers="d168951e119-desc d168951e132">Educational Institution Searchable Profile</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d168951e119-option" id="d168951e141">API Name</th>

            <td style="vertical-align:top;" headers="d168951e119-desc d168951e141">Educational_Institution_Searchable_Profile <p>The API name populates
                automatically.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d168951e119-option" id="d168951e152">Searchable Object</th>

            <td style="vertical-align:top;" headers="d168951e119-desc d168951e152">Educational Institution Searchable Profile</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d168951e119-option" id="d168951e161">Data Synchronization Job</th>

            <td style="vertical-align:top;" headers="d168951e119-desc d168951e161">None</td>

          </tr>
        </tbody></table>
    
    For Filter Field Display Formats, use these recommended fields and formats.
    
    | Field | Format |
    | --- | --- |
    | Educational Institution Format | Checkbox |
    | Educational Institution Name | Picklist |
    | Grades Offered | Checkbox |
    | Learning Category | Picklist |
    | Learning Format | Checkbox |
    | Learning Grade | Picklist |
    | Learning Program Name | Picklist |
    | Provider Name | Picklist |
    | Support Program Format | Checkbox |
    | Support Program Name | Picklist |
    
    For Filter Field Parsing, select these fields to parse:
    
    - Educational Institution Format
    - Grades Offered
    - Learning Category
    - Learning Format
    - Learning Grade
    - Support Program Format
3. Configure the search criteria for the Educational Institution Searchable Profile object. For example, create configurations so that applicants, students, and families can search by learning program, by support program, and by campus or school. In each configuration, select fields and options based on your intended search experience for the user.
    - [Search by learning program](https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_search_by_learning_program.htm&release=264.0.0&type=5 "Create a search criteria configuration for your learning programs in Campus and Program Finder. Define the fields that users use as filter criteria and the fields that they see for the search results. Select the fields that users use to sort and aggregate the results. Finally, select the actions that the user can take on the search records and define the location parameters.")
    - [Search by campus or support program](https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_search_criteria_for_campuses_and_programs.htm&release=264.0.0&type=5 "Create a search criteria configuration for your campuses and support programs in Campus and Program Finder. Define the fields that users use as filter criteria and the fields that they see for the search results. Select the fields that users use to sort and aggregate the results. Finally, select the actions that the user can take on the search records and define the location parameters.")
4. To make Campus and Program Finder available to students, applicants, and families, [add the Criteria-Based Search and Filter component to a page on your Experience Cloud site](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_experience_cloud.htm&type=5&language=en_US).