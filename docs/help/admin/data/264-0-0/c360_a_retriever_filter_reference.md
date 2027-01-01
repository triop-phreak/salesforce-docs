---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d28752ad87f600b23fad69c8b20da557992333d5193ed0ac249f7b2ebd67bfe8
title: Retriever Filters Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_retriever_filter_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_retriever_filter_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40d1fe9c533dde8b505c740276eb483427b698775bcfbd43162f11af089c6d47
description: Configure filter conditions for retrieval accuracy when you create or test retrievers in AI Models (formerly Einstein Studio). Use filter conditions to filter records retrieved for search queries. You can configure up to ten filter conditions for an individual retriever.
products:
  - Data 360
release: "264"
---
# Retriever Filters Reference

Configure filter conditions for retrieval accuracy when you create or test retrievers in AI Models (formerly Einstein Studio). Use filter conditions to filter records retrieved for search queries. You can configure up to ten filter conditions for an individual retriever.

## Supported Operators in Filter Conditions

 
| Operator | Example \[Field\]{Operator}\[Value\] |
| --- | --- |
| Equal To | Make **Equal To** Honda |
| Not Equal To | Trim **Not Equal To** High-End |
| Greater Than | ModelYear **Greater Than** 2000 |
| Less Than | ModelYear **Less Than** 2025 |
| Like | ModelName **Like** Civic |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

The Like operator only matches values that start with the input. It doesn't match values that contain or end with the input value. For example, in the case of a dynamic filter condition such as, Products Like {!$Products} with an input value "Civic". The retriever returns values starting with "Civic". It doesn’t return values such as "HondaCivic" or "HondaCivicSedan”. When you define filter conditions for retrievers with the Like operator, don’t add a trailing % to match values. A trailing % is appended internally to match values. In other applications like Prompt Builder or Flow Builder, you have to append a trailing% to include partial matches. For example, a retriever with a dynamic filter condition that uses the Like operator requires the trailing % in a prompt template.

Review these guidelines for supported filter field datatypes.

- Text: Maximum 255 character and 254 characters with the Like operator.
- Boolean: Supports True or False values.
- Number: Maximum 255 Characters and 254 with the Like operator.
- Date: Enter date in the format, Dec 31, 2024.
- ArrayOfTexts: Not supported

Field values can't include single quotes.

## Filter Condition Logic

Combine filter conditions with conditional logic to filter records retrieved.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d144818e160">Use Filter When</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d144818e163">Conditional Logic</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d144818e166">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Use Filter When" class="slds-cell-wrap" style="vertical-align:top;" headers="d144818e160 ">All Conditions Are Met </td>

            <td data-label="Conditional Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d144818e163 ">AND</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d144818e166 ">ModelType <strong>Equal To</strong> Sedan AND ModelYear <strong>Greater Than </strong>2000</td>

          </tr>
          <tr class="">
            <td data-label="Use Filter When" class="slds-cell-wrap" style="vertical-align:top;" headers="d144818e160 ">Any Condition Is Met</td>

            <td data-label="Conditional Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d144818e163 ">OR</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d144818e166 ">ModelType <strong>Equal To</strong> Sedan OR ModelType <strong>Equal To</strong> Hatchback</td>

          </tr>
          <tr class="">
            <td data-label="Use Filter When" class="slds-cell-wrap" style="vertical-align:top;" headers="d144818e160 ">Custom Condition Is Met</td>

            <td data-label="Conditional Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d144818e163 ">
              <p>The condition is built from the numbered filter conditions by using a custom
                logic.</p>
              <p style="margin-bottom:0;">Custom conditions include all filter conditions defined with a valid
                format. For example, when there are 3 filter conditions, a valid format can be 1
                AND (2 OR 3) or (1 OR 2) AND (NOT 3).</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d144818e166 ">
              <p>ModelName <strong>Equal To</strong> Civic AND (ModelType <strong>Equal To</strong> Sedan OR
                ModelType <strong>Equal To</strong> Hatchback)</p>
              <p style="margin-bottom:0;">(Model <strong>Equal To</strong> Civic OR Model
                <strong>Equal To</strong> Odyssey) AND (NOT Trim <strong>Equal To</strong> A-Spec)
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Dynamic Filter Conditions

Dynamic filter conditions accept values at run time. Configure up to ten dynamic filter conditions and provide values at run time when you test a retriever in the retriever playground or in prompt templates.

You can enter a placeholder value, or AI Models includes a variable by default. For example, `Itemname Equal To {!$ItemName}`. Review these guidelines for valid placeholder values.

- Contain only alphanumeric characters and non-consecutive underscores
- Begin with a letter
- Don't include spaces
- Don't end with an underscore
- Have a maximum character length of 40
- Are unique across all pre-filter fields