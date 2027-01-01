---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f566f6950eb650fa85de69b2bfc158ba10c470fbf0f960185fed0e894699dc1c
title: Create a Context Definition for Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_con_service_create_condefinition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_create_condefinition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bf2b13a8307a9c8e39cda8f43252182522df16ea570be9acab024ab06c9f9a5
description: Map primary and related objects with their attributes. These mappings make Salesforce data available as tokens for document templates.
products:
  - Salesforce Document Generation
release: "264"
---
# Create a Context Definition for Document Generation

Map primary and related objects with their attributes. These mappings make Salesforce data available as tokens for document templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10112e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10112e73 ">To create Context Definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10112e73 ">DocGen Designer</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)

Note To add or update nodes, deactivate the context definition first. After making changes, go to the context mapping page and click **Update SObject Mapping** to refresh the mappings. Then, open the mapping and edit the **Input Mapping**. Make sure the input mapping names match the attribute names. If they don’t match, data for those attributes won’t be hydrated.

1. From Setup, in the Quick Find box, find and select **Context Definitions**.
2. Create a context definition.
    1. Click **New**.
    2. Enter a **Label** and **API Name**.
    3. Select a **Primary Object**.
    4. Save your changes.
3. Add mappings to your context definition:
    1. On the **Related** tab, create context definition object mappings to define relationships between the primary object and related objects.
        
        For example, Account from Contract.
    2. For each object mapping, add **Field Mappings** to specify which fields is to be made available in the template.
        
        For example, Account Name, Contract Term.
    3. Save your changes.
        
        The context definition remains inactive until you activate it manually.

After you complete both the context definition and its mapping, go back to the context definition record and activate it. Activate the context definition so that you can select it during document template creation.

#### See Also

- [Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions.htm&type=5&language=en_US)
- [Create a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_create_context_definitions.htm&type=5&language=en_US)
- [Example: Generating a Contract Document by Using Context Service](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_usecase_one.htm&type=5&language=en_US)
- [Example: Generating a Proposal from a Quote by Using Context Service](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_usecase_two.htm&type=5&language=en_US)