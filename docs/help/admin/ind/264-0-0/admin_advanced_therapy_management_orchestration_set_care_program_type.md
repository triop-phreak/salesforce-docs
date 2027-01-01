---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7734a269c99bc91a01f55011bb9cee8f8ca5918feb8128c9e749c12ea71850c
title: Set the Care Program Category for Advanced Therapies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_orchestration_set_care_program_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_set_care_program_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fd4376fe2906573fa8805d8c50c9efdaa434896d4ef8d1cf73d1d21be8e6ea7
description: Therapy Orchestration only works for specialized care programs like advanced therapies. To ensure users can implement orchestration workflows for an advanced therapy care program,configure the Category field in the care program record.
products:
  - Life Sciences
release: "264"
---
# Set the Care Program Category for Advanced Therapies

Therapy Orchestration only works for specialized care programs like advanced therapies. To ensure users can implement orchestration workflows for an advanced therapy care program,configure the Category field in the care program record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59332e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59332e66 ">To edit care programs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59332e66 ">Read access on Care Program object</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59332e66 ">To add the Category field:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59332e66 ">Health Cloud Advanced Therapy Orchestration permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Care Programs**.
2. Select the care program record associated with a therapy.
3. In the dropdown, click **Edit**.
4. In the Category field, select **Advanced Therapy**.
5. Save your changes.

#### See Also

- [_Salesforce Help_: Create a Care Program and Add Related Records](https://help.salesforce.com/s/articleView?id=ind.admin_programs_create_program.htm&release=264.0.0&type=5 "To create a care program, define the program and the relationships and activities within it. Also create a care program product and care program provider and other records as needed.")