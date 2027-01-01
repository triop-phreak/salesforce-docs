---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bd2264ca7fc0d911141c0d08b0c385e6ea480ed17c45d865664ca5a973288ef
title: Validate the Risk Assessment Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_validate_the_risk_assessment_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_validate_the_risk_assessment_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a09eee3c0a2eff4059a141b031098991eca112d55e614680720ce94ed957ced5
description: When an applicant's KYC documents are approved, the Party Profile record's stage is updated to Risk Assessment.
products:
  - Financial Services
release: "264"
---
# Validate the Risk Assessment Status

When an applicant's KYC documents are approved, the Party Profile record's stage is updated to Risk Assessment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have the <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d205897e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d205897e66 ">To review the risk assessment status: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d205897e66 ">Financial Services Cloud Extension OR FSC Sales</td>

          </tr>
        </tbody>
      </table>

If you set up an expression set to determine the risk category and configured the Onboarding: Assess the Risk Category for the Party Profile and Update the Party Profile Stage flow with that expression set, the flow is invoked when the stage of the party profile record is updated to Risk Assessment. The flow also creates a Party Profile Risk record and stores the risk category.

1. From the App Launcher, find and select **Onboarding**.
2. Click the **Application Forms** tab.
3. From the Applicants section, click the applicant record for whom you want to perform the risk assessment.
4. In the Details section, under Party Profile, click the party profile record that’s related to the applicant.
5. Review the status and click **Finish**.