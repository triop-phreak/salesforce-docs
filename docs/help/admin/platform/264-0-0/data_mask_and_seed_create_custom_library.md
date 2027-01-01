---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f34b9ecea4ae7483a8704a469cafc475b2eb352f2697d30f376ec9ca468aa311
title: Define New Custom Libraries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_mask_and_seed_create_custom_library.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_create_custom_library.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4a8ccadded5f9d998c9576d59238a3a558c2f15c7f9f092d407dd76d14c4894
description: Create new custom libraries to add values to use to mask text or email fields in a masking policy.
products:
  - Salesforce Platform
release: "264"
---
# Define New Custom Libraries

Create new custom libraries to add values to use to mask text or email fields in a masking policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Starter Suite</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Data Mask add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d17271e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17271e84 ">To create a custom library:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17271e84 ">Data Mask And Seed User permission set</td>

          </tr>
        </tbody>
      </table>

1. In the Custom Libraries page, select the **New** button.
2. In the New Custom Library dialog, enter the library name, optionally enter a library description, and select a content type.
3. Click **Save** to create the new custom library. The new library is created empty of values and is automatically activated for use. The UI opens the new custom library page in Edit mode.
4. You can continue your work using either one of the following procedures:
    - [Manually add info entries to a custom library](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_add_to_custom_library.htm&release=264.0.0&type=5 "Use this procedure when you want to individually add a relatively small number of typical or standard values to a custom library. For example, for QA of sandbox masking you only need a library containing 15 female first names.")
    - [Use Einstein to generate info entries and add them to a custom library](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_add_to_custom_library_with_einstein.htm&release=264.0.0&type=5 "Use this procedure when you want to generate and add to a custom library a large number of values of a specific or unique type. For example, for your QA of sandbox masking you need to generate a custom library containing 100 cities having a population of over 5 million.")