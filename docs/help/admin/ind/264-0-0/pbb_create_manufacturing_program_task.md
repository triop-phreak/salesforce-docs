---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6fa0a0c665ef24d26e21b2564a50ad442dfdd06d99382496fd01b461ad9f406
title: Create a Manufacturing Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_create_manufacturing_program_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_create_manufacturing_program_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6be5578df83cd119569ad7dc539268da407d2cac5a807f82c31cf4679006dfe9
description: Account managers can easily create customer-specific programs using program templates.
products:
  - Manufacturing
release: "264"
---
# Create a Manufacturing Program

Account managers can easily create customer-specific programs using program templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101795e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101795e69 ">To create a manufacturing program:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101795e69 ">Program Based Business permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Manufacturing Programs**.
2. Click **New**.
3. Specify these values:
    
     
    | Field | Description |
    | --- | --- |
    | Name | Name of the manufacturing program. |
    | Manufacturing Program Template | Template associated with the manufacturing program. The available templates are defined by your admin. |
    | Status | Status of the program. |
    | Program Type | Type of the program. This field is currently not available for use. |
    | Related Manufacturing Program | Another manufacturing program associated with the manufacturing program. |
    | Start Date | Start date of the program. |
    | End Date | End date of the program. |
    
    ![Create a manufacturing program](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_mfg_manufacturing_program.png)
4. Save your work.

#### See Also

- [Create a Program Template](https://help.salesforce.com/s/articleView?id=ind.pbb_create_program_templates_task.htm&release=264.0.0&type=5 "Create program templates to define a structure for your manufacturing programs. Then your account managers can quickly and easily set up customer-specific programs using those templates. Define the template sections with associated forecast sets that contain configuration details for the manufacturing program, the program variants, and related components. Also map the forecast fact object that stores the data for the program, variants, or components to the respective forecast sets. For example, you can create a template called Auto Program Template to generate forecasts for parts and accessories associated with a vehicle manufacturer program.")