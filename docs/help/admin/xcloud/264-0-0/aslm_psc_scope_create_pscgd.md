---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 148ea78d699c4a7f99fc543ab32c004670a1ade3029ffc3933a5323d4252b07c
title: Create a Product Service Campaign Group Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_psc_scope_create_pscgd.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_scope_create_pscgd.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3cef6d168109de49d166fbe602be0d48acbaa6ba456c953b745935fd03b1e3e
description: Specify information about product service campaign definitions within groups based on attributes, such as the origin, status, or consequences of a campaign.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Product Service Campaign Group Definition

Specify information about product service campaign definitions within groups based on attributes, such as the origin, status, or consequences of a campaign.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27517e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27517e69 ">To create and update Product Service Campaign Group Definitions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27517e69 ">Product Service Campaign permission set</td>

          </tr>
        </tbody>
      </table>

Make sure your admin has added pick-list values for these fields.

- Classification
- Status

1. From the App Launcher, find and select **Product Service Campaign Group Definitions**.
2. Click **New**.
3. Provide values for these fields. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d27517e122-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d27517e122-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e133">Name</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e133">The name of the product service campaign group definition.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e142">Reporting Date</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e142">The date when the product service event is reported by a relevant stakeholder.
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e151">Reported By</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e151">The agency that reported the product service event. </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e160">Initiation Date</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e160">The date when the product service event is initiated. </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e170">Actual Completion Date</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e170">The date when the tasks associated with the product service event are completed.
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e179">Expected Completion Date</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e179">The date when the tasks associated with the product service event are planned for
              completion. </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e188">Classification</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e188">The category of the product service. <div><a name="aslm_psc_scope_create_pscgd__ul_ys3_qbf_ngc"><!-- --></a>
                <ul id="aslm_psc_scope_create_pscgd__ul_ys3_qbf_ngc">
                  <li>Safety Recall (mandated by the government)</li>

                  <li>Quality Recall (due to customer complaints or claims)</li>

                  <li>Voluntary Recall</li>

                </ul>
              </div>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e211">External ID</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e211">The unique identifier of the product service campaign group definition in an external
              system.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e220">External Data Source</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e220">The external data source where the product service group campaign definition is
              recorded.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e229">Source Document Reference </th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e229">The document of reference from an external source. </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e239">Type</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e239">The type of a product service campaign, such as a campaign for recall, upgrade or
              maintenance.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e248">Total Impacted Unit Count</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e248">The total number of product units to be impacted by a product service campaign.
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e257">Customer Point Of Contact</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e257">The point of contact for all communication with the customer.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e266">Internal Point Of Contact</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e266">The point of contact for all communication with the manufacturer associated with a
              product service campaign.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e275">Description</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e275">The description of the product service campaign group definition. </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e284">Status</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e284">The status of a product service campaign.<div><a name="aslm_psc_scope_create_pscgd__ul_uzk_wbf_ngc"><!-- --></a>
                <ul id="aslm_psc_scope_create_pscgd__ul_uzk_wbf_ngc">
                  <li>New</li>

                  <li>Open</li>

                  <li>Duplicate</li>

                  <li>Withdrawn</li>

                  <li>Closed</li>

                </ul>
              </div>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e314">Major Recall</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e314">Indicates whether the recall event is major or not.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e323">Severity</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e323">The severity of the product service event.<div><a name="aslm_psc_scope_create_pscgd__ul_lwz_ybf_ngc"><!-- --></a>
                <ul id="aslm_psc_scope_create_pscgd__ul_lwz_ybf_ngc">
                  <li>Critical</li>

                  <li>High</li>

                  <li>Medium</li>

                  <li>Low</li>

                </ul>
              </div>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e349">Current Impact</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e349">The current impact of the product service event.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e358">Resolution Measures</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e358">The measure taken to contain the product service event.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e367">Additional Information</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e367">Additional information about the product service campaign group definition.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e376">Incident Count</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e376">The number of incidents that have occurred for which a product service campaign needs
              to take place to prevent such incidences in the future, such as injuries.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e386">Claim Count</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e386">The approximate number of claims raised for the product service event.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27517e122-option" id="d27517e395">Potential Risks</th>

            <td style="vertical-align:top;" headers="d27517e122-desc d27517e395">The potential risks on stakeholders, such as an automotive company or customers, that
              could arise due to the non-implementation of a product service campaign.</td>

          </tr>
        </tbody></table>
4. Save your work.