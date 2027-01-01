---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ffda8994b0742f95e688f8d30a96d101372d41135b91361e0e90064a73c4a9e
title: Create Program Recommendation Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_create_program_recommendation_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_program_recommendation_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c645e75235c0f2738fe10104d9fd283774aa64f4558b2c43b24fdba0878f0c3
description: Create program recommendation rule records for the financial assistance program recommendation and eligibility. For example, create Insulin Financial Assistance Rule - Eligibility and Insulin Financial Assistance Rule - Recommendation for the Insulin programs.
products:
  - Life Sciences
release: "264"
---
# Create Program Recommendation Rules

Create program recommendation rule records for the financial assistance program recommendation and eligibility. For example, create `Insulin Financial Assistance Rule - Eligibility` and `Insulin Financial Assistance Rule - Recommendation` for the Insulin programs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d125595e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125595e72 ">To create a program recommendation rule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125595e72 ">
              <p>Manage Financial Assistance Program permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud
                Starter permission set OR Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Program Recommendation Rules**.
2. Click **New**.
3. Enter a name for the program recommendation rule.
4. In the **Program** field, select the Financial Assistance Program.
5. In the **Minimum Age** field, enter the minimum age of the patient.
6. In the **Maximum Age** field, enter the maximum age of the patient.
7. In the **Country** field, enter the name of the country.
8. In the **Recommended Program Priority** field, specify the priority of the Financial Assistance Program. Enter 1 for setting the program as the recommended program. The lowest number has the highest priority.
9. In the **Rule Type** field, select **Eligibility**.
10. Select **Inclusion Rule**.
11. Save the details.
12. Clone the rule that you created.
13. In the **Rule Type** field, select **Recommendation**.
14. Select **Active Commercial Insurance** if there’s a commercial member plan for the person account.
15. Save the details.