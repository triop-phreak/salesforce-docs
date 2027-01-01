---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a8789c3b7d1d8c49e5028d6fa54a6ed4bf318e676990bf3d1742321f7e1fc96
title: Considerations for Provider Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_provider_search_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_provider_search_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 322a68a96ab65c2cb581c03b671a0cbc652d3f458df6970c909e19c8008f3655
description: Understand how to effectively set up provider search.
products:
  - Public Sector
release: "264"
---
# Considerations for Provider Search

Understand how to effectively set up provider search.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

- If you clone the Criteria-Based Search and Filter permission set, make sure to enable the Use Criteria-Based Search and Filter system permission in the copy.
- To enable the Data Processing Engine definition to run successfully, make sure that your source objects don’t have duplicate conditions. The Data Processing Engine definition for provider search returns failed writeback records when:
    - Two or more benefit specialty records are associated with the same pair of benefit and care specialty records
    - Two or more healthcare practitioner facility records are associated with the same pair of healthcare provider and healthcare facility records
    - Two or more healthcare provider specialty records are associated with the same pair of healthcare provider and care specialty records
    - Two or more healthcare provider NPI records are associated with the same healthcare provider record
- If you delete records from the Benefit, Benefit Specialty, Healthcare Facility, Healthcare Practitioner Facility, Healthcare Provider, Care Provider Facility Specialty, or Care Specialty source object, then the Data Processing Engine definition deletes the corresponding Benefit Provider Searchable Field record the next time it runs. If you delete records from other source objects, then the Data Processing Engine definition updates the corresponding Benefit Provider Searchable Field record the next time it runs. In the updated record, the field from the deleted source record is set to empty.
- Provider search supports these field data types.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87590e76">Configuration</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87590e78">Supported Data Types</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d87590e76 ">Search Criteria</td>
                <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d87590e78 ">
                  <ul>
                    <li>Boolean</li>
                    <li>Lookup Relationship</li>
                    <li>Numeric</li>
                    <li>Picklist</li>
                    <li>Text</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d87590e76 ">Search Results</td>
                <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d87590e78 ">
                  <ul>
                    <li>Boolean</li>
                    <li>Date/Time</li>
                    <li>Picklist</li>
                    <li>Text</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d87590e76 ">Search Results Grouping and Aggregation</td>
                <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d87590e78 ">Text type fields</td>
              </tr>
            </tbody>
          </table>
    
    Provider search doesn’t support composite, formula, or encrypted fields.
- Criteria field mappings and result Field mappings are applied to all configurations that use the same searchable object configuration. So if you create field mappings for the Benefit Provider Searchable Field searchable object configuration, the mappings are applied to all configurations created for Benefit Provider Searchable Field. If you delete the mappings for one configuration record, the mappings are deleted for all other searchable object configurations that use the same object.
- Provider search uses the SOSL `FIND` clause. When you select search criteria fields, make sure you select text-indexed fields that yield only up to 4,000 records when used in a combination.