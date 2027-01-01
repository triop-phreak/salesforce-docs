---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71f9aa2d68af7b49c4deae0166a535fd225d8bb26b311fa58be9f69f72b66ce7
title: Clone a Rebate Program and Rebate Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_clone_program.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_clone_program.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4026e3144d69473df5a5f38cbc80c560ef33379f1f83e647f1bec42c0c1609a2
description: Use the Clone and Clone with Related actions on Rebate Program and Program Rebate Type records to copy a record along with its related records. For Advanced Rebate programs, this allows you to quickly replicate independent accrual and payout configurations for new regions or periods.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Clone a Rebate Program and Rebate Type

Use the Clone and Clone with Related actions on Rebate Program and Program Rebate Type records to copy a record along with its related records. For Advanced Rebate programs, this allows you to quickly replicate independent accrual and payout configurations for new regions or periods.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39954e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39954e63 ">To clone a rebate program</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39954e63 ">Rebate and Accrual Management Advanced Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From App Launcher search, enter Rebate Programs or Rebate Type, and then select **Rebate Programs or Rebate Type**.
2. From the Quick Actions Menu, select one of these fields and values.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39954e121">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39954e124">clone</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39954e127">clone with related</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39954e121 ">Rebate Program</td>

                <td data-label="clone" class="slds-cell-wrap" style="vertical-align:top;" headers="d39954e124 ">Copy the Rebate Program record and its core settings, including the
                  Execution Type.</td>

                <td data-label="clone with related" class="slds-cell-wrap" style="vertical-align:top;" headers="d39954e127 ">
                  <p>Copy the Rebate Program record with the option to copy related records: </p><a name="user_rebates_adv_clone_program__ul_wwm_dqy_xjc"><!-- --></a>
                  <ul id="user_rebates_adv_clone_program__ul_wwm_dqy_xjc">
                    <li>Program Rebate Type</li>

                    <li>Rebate Program Accrual Period</li>

                    <li>Rebate Program Payout Period</li>

                    <li>Program Rebate Type Benefit</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39954e121 ">Rebate Type</td>

                <td data-label="clone" class="slds-cell-wrap" style="vertical-align:top;" headers="d39954e124 ">Copy the Program Rebate Type record.</td>

                <td data-label="clone with related" class="slds-cell-wrap" style="vertical-align:top;" headers="d39954e127 ">
                  <p>Copy the Program Rebate Type record with the option to copy the following
                    related records: </p><a name="user_rebates_adv_clone_program__ul_ihw_fqy_xjc"><!-- --></a>
                  <ul id="user_rebates_adv_clone_program__ul_ihw_fqy_xjc">
                    <li>Program Rebate Type Benefit</li>

                    <li>Program Rebate Type Benefit Mapping</li>

                    <li>Program Rebate Type Filter</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
3. Update the Start Date, End Date, and other details as required.
4. For Advanced programs, ensure the Execution Type remains set to Advanced and the Source Matching Field is correctly mapped before saving.
5. Click **Save**.