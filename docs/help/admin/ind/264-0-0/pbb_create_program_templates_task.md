---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43acfc999c9718f4c79433000f27cacd527823c4d1bc50c349ec8c6e707f9676
title: Create a Program Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_create_program_templates_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_create_program_templates_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a491d2411952c1dd2e8c17d56fd1281a754e7df71cab7f4de3b97504802d5fc
description: Create program templates to define a structure for your manufacturing programs. Then your account managers can quickly and easily set up customer-specific programs using those templates. Define the template sections with associated forecast sets that contain configuration details for the manufacturing program, the program variants, and related components. Also map the forecast fact object that stores the data for the program, variants, or components to the respective forecast sets. For example, you can create a template called Auto Program Template to generate forecasts for parts and accessories associated with a vehicle manufacturer program.
products:
  - Manufacturing
release: "264"
---
# Create a Program Template

Create program templates to define a structure for your manufacturing programs. Then your account managers can quickly and easily set up customer-specific programs using those templates. Define the template sections with associated forecast sets that contain configuration details for the manufacturing program, the program variants, and related components. Also map the forecast fact object that stores the data for the program, variants, or components to the respective forecast sets. For example, you can create a template called Auto Program Template to generate forecasts for parts and accessories associated with a vehicle manufacturer program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10190e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10190e69 ">To create program templates</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10190e69 ">Program Based Business permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Program Based Business, and then select **Program Based Business**.
2. Click **New**.
3. Specify these values:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10190e131">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10190e134">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d10190e131 ">Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10190e134 ">Unique name for the program template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d10190e131 ">Status</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10190e134 ">
                  <p>Options include:</p>
                  <ul>
                    <li>Active</li>
                    <li>Inactive</li>
                    <li>Draft</li>
                  </ul>
                  <p style="margin-bottom:0;">A template is created in Draft status. To use the template to create programs, set
                    the status to Active.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d10190e131 ">Description</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10190e134 ">Description for the program template.</td>

              </tr>
            </tbody>
          </table>
    
    ![Create new template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_mfg_new_template.png)
4. Save your work.

1. **[Create a Template Section](https://help.salesforce.com/s/articleView?id=ind.pbb_create_template_section_task.htm&release=264.0.0&type=5)**  
    Template sections define the structure of a program template. The associated forecast set contains configuration details for the manufacturing program, the program variants, and related components.

#### See Also

- [Create a Manufacturing Program](https://help.salesforce.com/s/articleView?id=ind.pbb_create_manufacturing_program_task.htm&type=5&language=en_US)