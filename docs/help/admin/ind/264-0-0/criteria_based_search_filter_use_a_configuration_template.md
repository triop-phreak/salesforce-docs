---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33463280f63b3eaeb6ac6928e531c28a538ae503e6fac9f93225428a50ec3cb3
title: Use a Configuration Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/criteria_based_search_filter_use_a_configuration_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_use_a_configuration_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2c923575e28f0273f33b9d5e1edaa818734f299718563193e1d9bf4e00f00e2
description: Get started quickly by cloning a predefined configuration template instead of building a search, data sync, or action configuration from scratch.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Use a Configuration Template

Get started quickly by cloning a predefined configuration template instead of building a search, data sync, or action configuration from scratch.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, Nonprofit Cloud for Grantmaking, and Public Sector Solutions. View edition availability. <a href="https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_editions_perms.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and required permissions for Criteria-Based Search and Filter.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1124e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1124e69 ">To view and clone templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1124e69 ">Use Criteria-Based Search and Filter system permission</td>

          </tr>
        </tbody>
      </table>

Some products include predefined, read-only configuration templates for Criteria-Based Search and Filter. Templates give you a starting point for a search configuration, a searchable object configuration, or an action configuration, so you don't have to set up every field manually.

There are three types of templates:

- Search configuration templates provide a starting point for search criteria, result display, and filtering.
- Searchable object configuration templates provide a starting point for a searchable object's data sync settings.
- Action configuration templates provide a starting point for a search result action.

Templates are read-only, you can't edit or delete a template directly. To use one, clone it into an editable configuration record.

1. From Setup, in the Quick Find box, enter Criteria, then select **Criteria-Based Search and Filter**.
2. On the **Search Configuration**, **Searchable Object Configuration**, or **Action Configuration** tab, set **View by** to **Template records**.
3. Click a template to open its detail page.
4. Click **Clone**.
5. Enter a **New Label**, **New API Name**, and optional **Description**, then save.
6. The clone appears under **All records** as a regular, editable configuration that you can customize like any other search, data sync, or action configuration.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-criteria_based_search_filter-264-0-0-production-enus/3d43c33f-7c4d-420d-911f-1a360a5ce244/images/icon_note.png)

Note If a search configuration template references a searchable object configuration or action configuration template, cloning it automatically clones those referenced templates too, in the same action. Templates aren't versioned. If Salesforce updates a template, the update is applied to the existing template and it doesn't affect your cloned configuration. Salesforce doesn't guarantee that a template is never updated, or that every update creates a new template; existing templates can also be updated in place.