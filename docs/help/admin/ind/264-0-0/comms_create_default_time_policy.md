---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa6752de8501c41f945754278ebdcb9b55781d661d4cd5868c14018988f25451
title: Create Default Time Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_default_time_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_default_time_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40cd3f137401b503bddf8d60f096704085e701ad9561cf1988ae9dd541a772a3
description: This job will create a default time policy with start policy as purchase date and end policy as end of plan duration.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Default Time Policy

This job will create a default time policy with start policy as purchase date and end policy as end of plan duration.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158633e32">
            <p style="margin-bottom:0;">Applies to</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158633e38">
            <p style="margin-bottom:0;">CME Summer '19 and later releases</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d158633e32 ">
            <p style="margin-bottom:0;">Apex Name</p>
          </td>

          <td data-label="CME Summer '19 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d158633e38 ">
            <p style="margin-bottom:0;">EPCPostInstallService</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d158633e32 ">
            <p style="margin-bottom:0;">When to Run This Job</p>
          </td>

          <td data-label="CME Summer '19 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d158633e38 ">
            <p style="margin-bottom:0;">When doing a fresh install or upgrading to CME Winter
              '19 (CMT 104)</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d158633e32 ">
            <p style="margin-bottom:0;">Where to Run This
              Job</p>
          </td>

          <td data-label="CME Summer '19 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d158633e38 ">
            <p>From the Vlocity CMT Administration page:</p><a name="comms_create_default_time_policy__uuid-1d74b869-8e19-63ee-56ca-15493c0ddc18_procedure-idm4605738796236831716988596984"><!-- --></a>
            <ol id="comms_create_default_time_policy__uuid-1d74b869-8e19-63ee-56ca-15493c0ddc18_procedure-idm4605738796236831716988596984">
              <li>
                <p>Click <strong class="uicontrol">EPC Jobs</strong>. The EPC Jobs page
                  appears.</p>
              </li>

              <li>
                <p>Click <strong class="uicontrol">Start</strong> next to <strong class="uicontrol">CREATE DEFAULT
                    TIME POLICY</strong>.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d158633e32 ">
            <p style="margin-bottom:0;">Risks of Running This
              Job</p>
          </td>

          <td data-label="CME Summer '19 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d158633e38 ">
            <p style="margin-bottom:0;">No risk</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d158633e32 ">
            <p style="margin-bottom:0;">When Not to Run This
              Job</p>
          </td>

          <td data-label="CME Summer '19 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d158633e38 ">
            <p style="margin-bottom:0;">You only need to run this job once. There is no risk in
              running it again. The system detects if the default time policy was
              already generated.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d158633e32 ">
            <p style="margin-bottom:0;">More
              Information</p>
          </td>

          <td data-label="CME Summer '19 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d158633e38 ">
            <p>To use contextual discounts feature, you must run this
              job. This is required to define recurring adjustments for contextual
              discounts.</p>
            <p>This job creates a Time Policy and the name of the
              policy is hardcoded. This Time Policy is used as the default when creating
              a recurring discount.</p>
            <p style="margin-bottom:0;">Once the name of the Time Policy is
              modified, recurring discounts cannot be defined.</p>
          </td>

        </tr>
      </tbody>
    </table>