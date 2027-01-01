---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f95d29d5846a7c9797f111eece8170deb4cb9f37100cdeb6fcebc54f69574c5f
title: Update Page Layout Configurations for Financial Assistance Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_update_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_update_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e4351d1e70d453a655443a3e3e5bbaf7c955cc383b3221289a2550c642bc1c9
description: Certain fields on the objects that are required for using Financial Assistance Program aren’t available on the objects, by default. You must edit the objects and add them to the object.
products:
  - Life Sciences
release: "264"
---
# Update Page Layout Configurations for Financial Assistance Program

Certain fields on the objects that are required for using Financial Assistance Program aren’t available on the objects, by default. You must edit the objects and add them to the object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d206416e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206416e66 ">To update page layout configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206416e66 ">
              <p>Manage Financial Assistance Program permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud
                Starter permission set OR Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Here’s the list of objects and their fields that you must enable in the Page Layout.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206416e107">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206416e110">Required Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d206416e107 ">Applicant</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d206416e110 ">Care Program Enrollee</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d206416e107 ">Assessment</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d206416e110 ">Applicant</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d206416e107 ">Benefit</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d206416e110 "><a name="lsc_admin_financial_assistance_program_update_page_layout__ul_v13_sfq_zcc"><!-- --></a>
              <ul id="lsc_admin_financial_assistance_program_update_page_layout__ul_v13_sfq_zcc">
                <li>Enrollee Limit Frequency</li>

                <li>Enrollee Amount Limit</li>

                <li>Enrollee Transaction Amount Limit</li>

                <li>Budget Amount Used</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d206416e107 ">Benefit Assignment</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d206416e110 "><a name="lsc_admin_financial_assistance_program_update_page_layout__ul_w13_sfq_zcc"><!-- --></a>
              <ul id="lsc_admin_financial_assistance_program_update_page_layout__ul_w13_sfq_zcc">
                <li>Maximum Benefit Amount</li>

                <li>Minimum Benefit Amount</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d206416e107 ">Care Program Enrollee Product</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d206416e110 ">Program</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d206416e107 ">Coverage Benefit</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d206416e110 ">Pharma Copay Amount</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d206416e107 ">Program</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d206416e110 ">Application Appeal Limit</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d206416e107 ">Program Enrollment</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d206416e110 ">Care Program Enrollee</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d206416e107 ">Program Recommendation Rule</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d206416e110 ">Active Commercial Insurance</td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for Applicant, go to Page Layouts.
2. On the Page Layouts page, select **Applicant Layout**.
3. From the Fields section of the layout table, drag the Care Program Enrollee field to the Applicant Detail section.
4. To add the required fields to the page layouts for the other objects shown in the table, repeat these steps.

#### See Also

- [_Salesforce Help_: Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&type=5&language=en_US)