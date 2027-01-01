---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 021bc913274b28dac8066969e58dcc1e2f7a9568e478322969ba5971d48fde87
title: Create Search Configuration for Trial Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_setup_search_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_setup_search_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7a8c8312b78bcb979957891c6ddc4c70cf8dfaf852001edcac81b1d324d2370
description: Configure the trial search settings to tailor result relevance and display options.
products:
  - Life Sciences
release: "264"
---
# Create Search Configuration for Trial Search

Configure the trial search settings to tailor result relevance and display options.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

1. Select a search configuration type.
    1. From Setup, in the Quick Find box, enter Criteria-Based Search and Filter, and select it.
    2. Click the **Search Configuration** tab and then click **New**.
    3. For configuration type, select **Clinical Trial Search**, and then click **Next**.
2. Add details to the search configuration.
    1. Enter a name for the search configuration, such as Find a Clinical Trial.
        
        The API name is populated automatically.
    2. For searchable object, find and select **Research Study Searchable Field**.
    3. For Searchable Object Configuration, select the configuration record that you created in the searchable object configuration.
    4. (Optional) Enter a description for the search configuration.
    5. Click **Next**.
3. Select a FlexCard to display search results.
    1. Find and select the **TrialManagementCandidateTrialSearchResult** Flexcard.
    2. Click **Next**.
4. Configure distance criteria.
    1. Select a unit of measure that you want your users to use to filter research studies.
    2. Add values for the Distance Filter dropdown.
        
        Users can use these options to filter research studies based on distance from their location.
5. Select fields to group and aggregate search results. For Search Result Display Mode, you can select from two options Grouping and Aggregation and Multiple Fields.
    1. Select the Multiple Fields option to enable range-type filtering.
        
        You can select up to 20 fields in total, which includes both fields and range types.
    2. Select fields such as Intent, Phase, Research Study Type, Eligible Gender, Status for filtering, as needed.
    3. Click **Next**.
6. Configure range types for number and date fields to filter search results.
    
    1. Click **Add Range**.
    2. Select the Range Type as In-Range or Range Overlap.
        
        The In-Range type includes values that fall completely within the specified range. The Overlap Range type includes values that extend into or overlap with the specified range.
    3. Click **Next**.
    
    - If you select Range Type as In-Range, then select an option from the Range Field. For example, Current Enrollee Count.
    - If you select Range Type as Range Overlap, then selelect a Minimum Range Field and a Maximum Range Field. For example, Current Enrollee Count as Minimum Range Field and Target Enrollee Count as a Maximum Range Field.
7. Select fields based on which search results can be sorted.
    1. Select the fields that you want to display. For example, you can select Current Enrollee Count and Number of Sites.
    2. Turn on **Single Sort** option.
        
        Allows users to sort search results based on only one field at a time.
    3. Click **Next**.
8. Skip select actions for search results page because actions don’t apply for the card view.
9. Click **Done**
    
    You see a toast message confirming that your search configuration is successfully created.
10. Activate your search configuration.