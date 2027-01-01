---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 946107d1a148ed9985f0b723ac70ed3a172524843d76ee69ad8b4f54e0672786
title: Filter Articles with Data Category Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_category_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_category_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dec9a760b644e99ccf0cd5b6e968093d805ce461bb43356a40e0c3e981ba027d
description: Make suggested articles more relevant when solving cases. Map case fields to data categories to filter for articles assigned to those data categories. For example, cases with a field for which product they are about can be mapped to the data category of that product. Articles assigned that category or product, are filtered to the top of the suggested article list.
products:
  - Service Cloud
release: "264"
---
# Filter Articles with Data Category Mapping

Make suggested articles more relevant when solving cases. Map case fields to data categories to filter for articles assigned to those data categories. For example, cases with a field for which product they are about can be mapped to the data category of that product. Articles assigned that category or product, are filtered to the top of the suggested article list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23236e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23236e59 ">To map data category groups</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23236e59 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage
                Salesforce Knowledge</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important

- Filtering articles based on case information is only supported in text and picklist fields.
- Filters are applied to Knowledge results after the case has been saved.
- Filters are applied after a Knowledge search and only to the articles returned in the search.
- Using Filters does not return a list of all articles that match the filter criteria. Instead, the filters are applied to the initial pool of article results returned.
- Results may be filtered after a search.
- A category group can only be used once in a data category mapping.
- Suggested articles are returned if Suggest articles for cases considering case content is enabled. When suggested articles is disabled, search uses data category mappings. Case subject fields are used when there are no data category mappings.

To implement data category mapping, select which case fields map to which data categories and set a default data category for cases that have no value for the mapped fields.

For information on data categories, see [Work with Data Categories](https://help.salesforce.com/s/articleView?id=service.category_whatis.htm&release=264.0.0&type=5 "Data categories are used in Salesforce Knowledge (articles and article translations), Ideas, Answers, and Chatter Answers to help classify and find articles, questions, or ideas. You can use data categories to control access to a particular set of articles, questions or ideas.").

1. From Setup, enter Data Category Mappings in the Quick Find box, then select **Data Category Mappings**.
2. In the Case Field column, use the drop-down list to add a field.
3. In the Data Category Group column, use the drop-down list to map the information from the lookup field to a data category.
4. In the Default Data Category column, use the drop-down list to assign a data category when the field value does not match any categories from the category group.
5. Click **Add**.

#### See Also

- [Salesforce Knowledge Help and Resources](https://help.salesforce.com/s/articleView?id=service.knowledge_map.htm&release=264.0.0&type=5 "Find the information you need about Salesforce Knowledge. Explore help documentation, developer documentation, and Trailhead modules.")