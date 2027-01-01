---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7e2cf555bdbdc1371bc96e6bd904245aacdfc5accb4e175b3754b165ae4d61b
title: Configure External User Assessments for Site Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_site_management_configure_external_user_assessments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_configure_external_user_assessments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05813e33be5a522a205b03714a1b96a31de107530b265577ca0f29d9e5801825
description: Help study managers send site feasibility questionnaire to the clinical trial sites. When the questionnaire is sent, the investigators at the sites receive a link to complete the assessment on the Experience Cloud portal within a specific date.
products:
  - Life Sciences
release: "264"
---
# Configure External User Assessments for Site Management

Help study managers send site feasibility questionnaire to the clinical trial sites. When the questionnaire is sent, the investigators at the sites receive a link to complete the assessment on the Experience Cloud portal within a specific date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72716e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72716e66 ">To configure assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72716e66 ">
              <p style="margin-bottom:0;">Industries Assessment permission set license</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Site Management guided setup, under Configure Digital Experiences, click **Go to Assessment Setup** next to Configure External User Assessments.
2. In the Assessment Setup page, turn on **External User Assessments**.
3. Set the default number of days until the assessment envelope expires, and save your changes.
    
    The assessment envelope contains all the assessments that the study manager sends to the sites. They can change the default expiration date before sending the assessments, but the expiration date can’t exceed 30 days.
4. In Send Email Assessment Flow, click **Edit**.
5. Select the Send Email Assessment Flow that is customized for your requirements, and save your changes.
    
    If the Send Email Assessment Flow isn’t in the dropdown, check to see if it’s activated.

#### See Also

- [_Salesforce Help_: Customize the Assessment Envelope Email Template Flow](https://help.salesforce.com/s/articleView?id=ind.hc_assessments_envelope_email_template_flow.htm&language=en_US)