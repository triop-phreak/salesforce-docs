---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44b9be989eb44127ea5e482d6781567f8bb74ae6e05b62f23d179b6f016141de
title: Check the RFM Score Calculation Process in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_check_the_rfm_score_calculation_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_check_the_rfm_score_calculation_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5631b7ae2efbdc3d5c59d0ca554226232a5aa71b9d5b5caa1eb648e40053731
description: Use Monitor Workflow Services to view the statuses of RFM score calculation jobs.
products:
  - Education Cloud
release: "264"
---
# Check the RFM Score Calculation Process in Education

Use Monitor Workflow Services to view the statuses of RFM score calculation jobs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31725e42">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d31725e42 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d31725e42 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
                and <strong>Developer</strong> Editions with Education Cloud</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31725e90">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31725e93">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31725e90 ">To view statuses of RFM score calculation jobs:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d31725e93 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission set</a></p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Monitor, and select **Monitor Workflow Services**.
2. To see when all score calculation processes are complete, open the RFM Score Calculation job and go to the **Tasks** tab.