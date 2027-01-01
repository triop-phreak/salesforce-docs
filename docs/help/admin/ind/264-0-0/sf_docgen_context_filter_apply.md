---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 885b3146db609a34ed97303e57b053605ada2a4a6d923d865cb582dcc9c3ffee
title: Apply a Context Filter for Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_context_filter_apply.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_context_filter_apply.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fec6dc47af3f7861bed1c80a13d82ab54ba9f2b6ff52a58e146f06bd78a0686
description: Apply a filter to a template to control which data the context service fetches each time the template is used to generate a document. A context filter can refine data by applying defined conditions, sort records by a single attribute, or limit the number of records returned after sorting.
products:
  - Salesforce Document Generation
release: "264"
---
# Apply a Context Filter for Document Generation

Apply a filter to a template to control which data the context service fetches each time the template is used to generate a document. A context filter can refine data by applying defined conditions, sort records by a single attribute, or limit the number of records returned after sorting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17082e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17082e73 ">To create context filters:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17082e73 ">DocGen Designer</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Define the context structure. See [Context Definition for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_condefinition.htm&type=5&language=en_US).
- Create a context mapping. See [Context Mapping for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_contextmapping.htm&type=5&language=en_US).
- Map all attributes that you plan to use in filter conditions or sorting.

1. [Create a context filter](https://help.salesforce.com/s/articleView?id=ind.context_service_create_a_context_filter.htm&type=5&language=en_US).
    
    The filter becomes available automatically to document templates that use the associated context definition. See [Context Filter Capabilities and Limits](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_context_filters_limits.htm&release=264.0.0&type=5 "Review supported capabilities and limits for context filters in Salesforce Document Generation.")
2. Apply the context filter to a document template.
    1. [Create a Document Template by Using Context Service for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_create_doctemplate.htm&type=5&language=en_US).
    2. For the token mapping method, select **Context Service**.
    3. Select the context definition and mapping.
    4. For Context Filter Name, select the filter you previously created.
        
        If a filter references an unmapped attribute, document generation fails at run time.
    5. Save the template.
        
        Document generation applies the filter automatically only during document generation. The filter doesn’t apply during document edits.

#### See Also

- [Context Service for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_docgen_one.htm&type=5&language=en_US)
- [Create a Document Template by Using Context Service for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_create_doctemplate.htm&type=5&language=en_US)
- [Context Filters](https://help.salesforce.com/s/articleView?id=ind.context_service_context_filters.htm&type=5&language=en_US)