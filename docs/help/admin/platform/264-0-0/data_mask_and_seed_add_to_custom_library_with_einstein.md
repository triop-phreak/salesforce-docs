---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1429a6b0bd273481b24dd6c20d375a5b8b080f0826aedf5a3a8263e1c29313a
title: Generate and Add Values to a Custom Library with Einstein
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_mask_and_seed_add_to_custom_library_with_einstein.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_add_to_custom_library_with_einstein.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac0acb3a72447c5b717d98c152f080a77f43db93b4218fc44c4d774bc420d4f5
description: Use this procedure when you want to generate and add to a custom library a large number of values of a specific or unique type. For example, for your QA of sandbox masking you need to generate a custom library containing 100 cities having a population of over 5 million.
products:
  - Salesforce Platform
release: "264"
---
# Generate and Add Values to a Custom Library with Einstein

Use this procedure when you want to generate and add to a custom library a large number of values of a specific or unique type. For example, for your QA of sandbox masking you need to generate a custom library containing 100 cities having a population of over 5 million.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Starter Suite</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Data Mask add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d17798e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17798e84 ">To generate and add custom library values with Einstein:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17798e84 ">Data Mask And Seed User permission set</td>

          </tr>
        </tbody>
      </table>

Each use of Einstein generates a maximum of 100 values. Therefore, if you need to generate more than this maximum, you have to perform multiple generations using Einstein, as you require. With each generation, Einstein adds the new values to the custom library you are working in.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note Remember to always select the Save Library Settings button to save newly added custom library values. Unsaved changes are lost when you navigate away from the custom library page.

1. In the displayed custom library page, click the **Create with Einstein** button.
2. In the Create with Einstein dailog, do the following:
    1. In the Number of Entries field, enter the number of values that you want Einstein to generate (maximum number is 100).
    2. In the description field, describe the type of values you want Einstein to generate.
    3. Click the **Create with Einstein** button to initiate the generation. When the generation completes, the UI re-displays the custom librarypage with the generated values added to the custom library content.
3. Click the **Save Library Settings** button to save the updated custom library content. The custom library page re-displays in view-only mode.
4. When the custom librarypage is in view-only mode, click the **Edit Library Settings** button to return the page to Edit mode.