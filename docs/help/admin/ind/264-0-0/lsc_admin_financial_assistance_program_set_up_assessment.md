---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4b6ec63c54167239edbc0ec04d59b575dccf70044262676b8125061c4cd848d
title: Set up Assessment for Financial Assistance Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_set_up_assessment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_set_up_assessment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c26f280ee433f6d350d48fb513439e0db6470e7aac0cc1e9347a08fec6c04870
description: To enable Assessments, you must install Omnistudio, enable Discovery Framework, and update the Omnistudio settings.
products:
  - Life Sciences
release: "264"
---
# Set up Assessment for Financial Assistance Program

To enable Assessments, you must install Omnistudio, enable Discovery Framework, and update the Omnistudio settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81814e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81814e66 ">To set up assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81814e66 ">
              <p>Manage Financial Assistance Program permission set</p>
              <p>AND</p>
              <p>OmniStudio Admin
                permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help_: Assessments and Surveys](https://help.salesforce.com/s/articleView?id=ind.provide_assessments_and_surveys_for_gathering_information.htm&type=5&language=en_US)

## Prepare Your Org to Use Assessments

To use Financial Assistance Program, install Omnistudio. See [Install Omnistudio](https://help.salesforce.com/s/articleView?id=ind.lsc_omnistudio.htm&type=5&language=en_US).

1. Enable Discovery Framework.
    1. From Setup, in the Quick Find box, enter Discovery Framework, and then select **General Settings**.
    2. Turn on **Discovery Framework**, **Enhanced Questions**, **Import or Export**, and **Sample Templates**.
2. Update the Omnistudio settings.
    1. From Setup, in the Quick Find box, enter OmniStudio Settings, and then select **OmniStudio Settings**.
    2. Turn off **Managed Package Runtime**.
    3. Verify that Omnistudio MetaData is turned on.

## Deploy Financial Assistance Program Assessments

1. In Setup, search for **Discovery Framework Sample Templates**.
2. Click **Deploy** for the Financial Assistance Program Application Assessment template with v2 as Available New Version. Then click Deploy again.
3. Activate Integration Procedures.
    1. From the App Launcher, find and select **OmniStudio Integration Procedures**.
    2. In the quick find field, enter lsfinc to show the relevant Integration Procedures.
    3. Click**LsFinclAsst/CreateApplicationFormAndRelatedRecordsWithAttachments.**
    4. In the **Integration Procedure Designer** page for the Integration Procedure, click **Activate Version**.
    5. In the Integration Procedures list, click **LsFinclAsst/GetSelectedDrugsData**.
    6. In the **Integration Procedure Designer** page for the integration procedure, click **Activate Version**.
4. Record the Omnistudio package namespace.
    1. In Setup, in the Quick Find box, enter Installed Packages.
    2. In the Installed Packages section, copy the Omnistudio package namespace in the **Namespace Prefix** column.
5. Update OmniScript.
    1. From the App Launcher, find and select **OmniScripts**.
    2. Click **FinancialAssistanceProgram/ApplicationForm**, and click the appropriate version of the OmniScript.
    3. Click **Save Responses**.
    4. In the **Remote Class** field under the Remote Properties section on the right, replace the current entry with the following: Omnistudiopackagenamespace.StoreResponses.
        
        Replace Omnistudiopackagenamespace with the OmniStudio package namespace that you recorded.
    5. Activate the version.