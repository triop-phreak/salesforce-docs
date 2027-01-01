---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be69afe8d8323e2151c7ef734a06f59993221d2c739a48b91c6d756453deb8e0
title: Configure Medicare Sales Flow Inputs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_dhi_configure_medicare_sales_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_configure_medicare_sales_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ca3ac5dc33b8792f285e609609b9bce742a43aace8e6a90d108d437638270e8
description: Provide the flow inputs required to identify the opportunity, catalog, territory, appointment type, sales stage, transaction type, and authorization forms used throughout Medicare Sales Flow. Optionally, configure compliance hours, scheduling policy details, and engagement channel type IDs to support appointment scheduling and compliance requirements.
products:
  - Health
release: "264"
---
# Configure Medicare Sales Flow Inputs

Provide the flow inputs required to identify the opportunity, catalog, territory, appointment type, sales stage, transaction type, and authorization forms used throughout Medicare Sales Flow. Optionally, configure compliance hours, scheduling policy details, and engagement channel type IDs to support appointment scheduling and compliance requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud
              </p>
            </td>

          </tr>
        </tbody>
      </table>

| User Permissions Needed |
| --- |
| Health Cloud Foundation permission set |

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Select **Start Medicare Sales**.
3. Find the element that creates or updates the quote.
4. Set **Quote Transaction Type** to **Standard Configurator**.
    
    If Quote Transaction Type is any other value, save quote fails.
5. In Flow Builder, add values for these input variables. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d26812e129-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d26812e129-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d26812e129-option" id="d26812e140">Input Variable</th>

            <td style="vertical-align:top;" headers="d26812e129-desc d26812e140">Description</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d26812e129-option" id="d26812e149">
              <p>OpportunityTypeFilter</p>
            </th>

            <td style="vertical-align:top;" headers="d26812e129-desc d26812e149">
              <p>The opportunity type filter used for opportunity selection.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d26812e129-option" id="d26812e164">
              <p>ContactRole</p>
            </th>

            <td style="vertical-align:top;" headers="d26812e129-desc d26812e164">
              <p>The contact role associated with the Medicare sales process.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d26812e129-option" id="d26812e179">
              <p>BusinessMilestoneType</p>
            </th>

            <td style="vertical-align:top;" headers="d26812e129-desc d26812e179">
              <p>The business milestone type used to filter enrollment periods.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d26812e129-option" id="d26812e195">
              <p>IdentifierUsageType</p>
            </th>

            <td style="vertical-align:top;" headers="d26812e129-desc d26812e195">
              <p>The identifier usage type for contact verification and compliance.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d26812e129-option" id="d26812e210">
              <p>SoaOpportunityStage</p>
            </th>

            <td style="vertical-align:top;" headers="d26812e129-desc d26812e210">
              <p>The opportunity stage for scope of appointment compliance.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d26812e129-option" id="d26812e225">
              <p>transactionType</p>
            </th>

            <td style="vertical-align:top;" headers="d26812e129-desc d26812e225">
              <p>The transaction type for plan selection.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d26812e129-option" id="d26812e240">
              <p>catalogId</p>
            </th>

            <td style="vertical-align:top;" headers="d26812e129-desc d26812e240">
              <p>The ID of the product catalog.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d26812e129-option" id="d26812e255">
              <p>territoryId</p>
            </th>

            <td style="vertical-align:top;" headers="d26812e129-desc d26812e255">
              <p>A collection of comma separated service territory IDs for scheduling appointment
                slots.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d26812e129-option" id="d26812e270">
              <p>workTypeGroupId</p>
            </th>

            <td style="vertical-align:top;" headers="d26812e129-desc d26812e270">
              <p>The work type group ID defining the appointment type.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d26812e129-option" id="d26812e286">
              <p>schedulingPolicyId</p>
            </th>

            <td style="vertical-align:top;" headers="d26812e129-desc d26812e286">
              <p>The ID of the scheduling policy used for appointment availability.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d26812e129-option" id="d26812e301">
              <p>repAuthorizationFormTextId</p>
            </th>

            <td style="vertical-align:top;" headers="d26812e129-desc d26812e301">
              <p>The ID of the authorization form text record for the representative consent.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d26812e129-option" id="d26812e316">
              <p>authorizedRepAuthorizationFormTextId</p>
            </th>

            <td style="vertical-align:top;" headers="d26812e129-desc d26812e316">
              <p>The ID of the authorization form text record for the authorized representative
                consent.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d26812e129-option" id="d26812e331">
              <p>beneficiaryAuthorizationFormTextId</p>
            </th>

            <td style="vertical-align:top;" headers="d26812e129-desc d26812e331">
              <p>The ID of the authorization form text record for the beneficiary consent.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d26812e129-option" id="d26812e346">
              <p>enrolRepAuthorizationFormTextId</p>
            </th>

            <td style="vertical-align:top;" headers="d26812e129-desc d26812e346">
              <p>The ID of the authorization form text record for the representative enrollment consent.
              </p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d26812e129-option" id="d26812e361">
              <p>enrolBeneficiaryAuthorizationFormTextId</p>
            </th>

            <td style="vertical-align:top;" headers="d26812e129-desc d26812e361">
              <p>The ID of the authorization form text record for the beneficiary enrollment consent. </p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d26812e129-option" id="d26812e377">
              <p>(Optional) ComplainceHour </p>
            </th>

            <td style="vertical-align:top;" headers="d26812e129-desc d26812e377">
              <p>The minimum compliance hours required between scope of appointment and
                booking/appointment. </p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d26812e129-option" id="d26812e392">
              <p>(Optional) SchedulingPolicyName</p>
            </th>

            <td style="vertical-align:top;" headers="d26812e129-desc d26812e392">
              <p>The developer name of the scheduling policy used for appointment availability. </p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d26812e129-option" id="d26812e407">
              <p>(Optional) EngagementChannelTyeIds</p>
            </th>

            <td style="vertical-align:top;" headers="d26812e129-desc d26812e407">
              <p>A collection of comma separated engagement channel type IDs for scheduling
                appointments.</p>
            </td>

          </tr>
        </tbody></table>
6. Click **Save As**, and select **A New Flow**.
7. Enter a label, API name, and description for the new flow and click **Save**.
8. Click **Activate**.