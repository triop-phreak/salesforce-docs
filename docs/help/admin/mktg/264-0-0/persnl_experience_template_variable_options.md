---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8560aa0ee4bce01c4508d2733ba4451bfbb9c4f1d8210f1bcd0d27e02bd3a917
title: Template Variables Advanced Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_experience_template_variable_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_variable_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 803935676da9a867b8569aa207c89bcb76435dd3da65caeead3dc60bc6e3d852
description: These advanced options are primarily for building agentic experiences. For standard experience templates, use the default configurations.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Template Variables Advanced Options

These advanced options are primarily for building agentic experiences. For standard experience templates, use the default configurations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d3793e28">Option</th>
        <th class="slds-cell-wrap" scope="col" id="d3793e31">Description</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Option" headers="d3793e28">Is Required</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d3793e31">Specifies whether the variable must have a value at runtime. The value can come
          from the default template value or an overridden value set during a personalization
          experience configuration.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Option" headers="d3793e28">Is Overridable</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d3793e31">Defines if the default variable value can be changed when a user configures a
          personalization experience in Web Personalization Manager.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Option" headers="d3793e28">Config Type</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d3793e31">Specifies the source of the variable's default value. <ul>
            <li>Schema Path: Uses an attribute from the selected content schema. Schema Path is
              the recommended default for standard templates.</li>

            <li>Static Value: Accepts a manually provided text value. Used mainly for agent
              scripts.</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Option" headers="d3793e28">Delete</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d3793e31">Removes the variable from the template.</td>
      </tr>
    </tbody></table>

For information about mapping variables in web experience templates, see [How Variable Mapping Works in Handlebars with JavaScript Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_variable_mapping.htm&release=264.0.0&type=5 "Variables map Personalization Content Schema fields to template content, so your template code doesn't depend on source field names.").