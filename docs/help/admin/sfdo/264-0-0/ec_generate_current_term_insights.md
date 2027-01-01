---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e74dd2b7cb34d342647b13cfb976a758acd0977333a6ccb8a5558281d8a59ffc
title: Generate Current Term Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_generate_current_term_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_generate_current_term_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f88c110bf1ede8c92f43ca5c7180f2f413f4344ac3d66c82fc632a6bfe5af6d7
description: Use Einstein Academic Insights to generate the current term insights on a student.
products:
  - Education
release: "264"
---
# Generate Current Term Insights

Use Einstein Academic Insights to generate the current term insights on a student.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions">
        <caption>Required Editions</caption>
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions with with these enabled licenses and add-ons:
              </p>
              <ul>
                <li>Education Cloud license</li>

                <li>Agentforce for Education add-on license</li>

                <li>Data 360 as part of an Agentforce add-on or as a standalone license</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17160e89">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17160e92">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d17160e89 ">To generate academic and current term insights:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17160e92 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p><samp class="parmname">Data 360</samp> User</p>
              <p>AND</p>
              <p>Einstein Copilot for Salesforce User </p>
              <p>AND</p>
              <p>Einstein for Education Cloud Access</p>
              <p>AND</p>
              <p>Einstein for Service Innovations</p>
              <p>AND</p>
              <p>Omnistudio User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Prompt Template User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Cases**.
2. Click any case record.
3. Generate current term insights using Einstein.
    1. Go to the Engagement Panel component configured for current term insights.
    2. To accept the disclaimer and proceed, click **Got It**.
        
        Einstein analyzes and generates the insights.
    3. To regenerate the insights, click **Generate**.
    4. If needed, edit or copy the insights.