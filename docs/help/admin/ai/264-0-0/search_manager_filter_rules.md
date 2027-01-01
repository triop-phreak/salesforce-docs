---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0129cc7fc9f74e0a5ad87868c7675ad351c8383982f0633a882cd8d3cfbfd0fc
title: Filter Search with Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_manager_filter_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_manager_filter_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8b6dc9eacdd6cb132cd907b3fafa5eb439e5ef062c73cc67c282febf0cc1c48
description: Filter out irrelevant results before your users see them by adding rules to a search configuration. Rules are hidden filters that define the scope of the search results to show.
products:
  - Cross Cloud
release: "264"
---
# Filter Search with Rules

Filter out irrelevant results before your users see them by adding rules to a search configuration. Rules are hidden filters that define the scope of the search results to show. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Einstein Search in Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7414e34">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7414e34 ">To use Search Manager:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7414e34 ">Customize Application AND View Setup</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Search Manager, and then select **Query Configurations**.
2. Click a configuration.
    
    You need a configuration to define rules. See [Target a Search Configuration for a Channel](https://help.salesforce.com/s/articleView?id=ai.search_manager_target_channel.htm&release=264.0.0&type=5 "Create a configuration to target specific user needs in global search, users in Experience Cloud sites, or service agents in the Knowledge console. Select searchable objects and fields, and optimize search.").
3. In the Objects list, select an object. If you already have one or more rules defined, click **Add Rule**.
4. Select a field, operator, and value. 
    
    To appear in the search results, a result must match every rule. For example, if your users only want to see active cases, define a rule in the Case object. Select the Status field, the Not Equals operator, and the Closed value.
5. Save your changes.

The rule is immediately applied. 

- **[Considerations for Rules](https://help.salesforce.com/s/articleView?id=ai.search_manager_considerations_rules.htm&release=264.0.0&type=5)**  
    Keep a few considerations in mind when defining rules in a Search Manager configuration.