---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d44860fcc1278ec50e400b6c9388d354f23f29dc6a53e067c94f9b6f36456f6d
title: Create an Assessment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_create_assessment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_assessment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 999b65a65ca2795803fba719709a68048b79bcf1a64f059e7aa44b37ae698897
description: Care managers use assessments to gather information from patients. For an assessment to be compatible with Integrated Care Management, its questions must be of the type single-select or multi-select, and the responses for those questions must be under 255 characters.
products:
  - Health
release: "264"
---
# Create an Assessment

Care managers use assessments to gather information from patients. For an assessment to be compatible with Integrated Care Management, its questions must be of the type single-select or multi-select, and the responses for those questions must be under 255 characters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d208151e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d208151e66 ">To create an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d208151e66 ">OmniStudio Admin permission set</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d208151e66 ">Create, Read, Edit, and Delete access for Assessment Question</td>

          </tr>
        </tbody>
      </table>

To learn how to create an assessment, see [Create an Assessment with Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.create_an_assessment_with_discovery_framework.htm&release=264.0.0&type=5 "Create an assessment form using the OmniScript designer in the OmniStudio app. The Assessment component shows assessments that you create using the Discovery Framework.").

After creating assessments with questions, next we map their questions and responses to recommendations.