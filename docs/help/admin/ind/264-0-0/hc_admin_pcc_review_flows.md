---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49e92eff2f7a450f272990c817f11215a46553e61bfdcfa007ce924e49471286
title: Review Payer Contact Center Claims Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_review_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_review_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4eb7eebc215b93e7364ce2ca3098343e70450870f37304b674129cbb35b7fa84
description: To support payer contact center processes, review and update claims flows.
products:
  - Health
release: "264"
---
# Review Payer Contact Center Claims Flows

To support payer contact center processes, review and update claims flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115721e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115721e71 ">To open, edit, create, activate or deactivate a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115721e71 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open a flow and review the data space for the Get Records elements.
3. Review these flows and elements. Make sure that the Data Space referenced in these elements matches data space that contains your claims data.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d115721e130">Flow Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d115721e133">Get Record Element</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d115721e130 ">Get Claims</td>

                <td data-label="Get Record Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d115721e133 ">
                  <p>Get Claims</p>
                  <p>Get Claim Participant Records by Name</p>
                  <p>Get Claims by Claim
                    ID</p>
                  <p>Get Claims by Status</p>
                  <p>Get Claim Participants by Name</p>
                  <p style="margin-bottom:0;">Get Claims by
                    Participant and Status</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d115721e130 ">Get Claim Summary</td>

                <td data-label="Get Record Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d115721e133 ">
                  <p>Get Claim Records</p>
                  <p style="margin-bottom:0;">Get Claim Item Records</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Save your work.

#### See Also

- [Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US)