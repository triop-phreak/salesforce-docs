---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f5596b81799f0e8cffad23591ad2756856683e3b21b90b392d748499d35ad54
title: Add External Storage Search to a Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_external_storage_search_add_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_add_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 418caa64d9501ae4608299c41e5a47889c4603fba89f99bad39b48790c4c4ee5
description: Add the Amazon S3 Search Results component to a Lightning record page so that users can search files associated with the current record.
products:
  - Public Sector
release: "264"
---
# Add External Storage Search to a Record Page

Add the Amazon S3 Search Results component to a Lightning record page so that users can search files associated with the current record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31955e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31955e38 ">To edit Lightning pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31955e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you begin, connect and test the external search service.

1. From Setup, open the Lightning record page in Lightning App Builder.
2. From the component list, drag the **Amazon S3 Search Results** component onto the page.
3. Optionally, set **Minimum Relevance Score (%)** to a value from 0 through 100.
    
    To show all returned results, leave Minimum Relevance Score (%) set to its default value of 0.
4. Optionally, set **Maximum Search Results** to a value from 1 through 100.
    
    The default value is 100.
5. Save and activate the page.

The component works only on a record page because it searches files associated with the current record.

Users with the required permissions can now search files associated with the record.

#### See Also

- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US)
- [Search File Content on a Record Page](https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_use.htm&release=264.0.0&type=5 "Describe the information that you need and review relevant content in Amazon S3 files associated with a Salesforce record.")