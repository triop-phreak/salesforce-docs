---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3d65f0900e2be220664fc6b3498ff7e2e33f22d5bd94932a2c5c123c68626c8
title: Institution Doctor Account Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_account_management_ins_doc_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_account_management_ins_doc_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 705b209748e689883d4fccc3f9708a53a338eac22370bdb1a6e6fff1fcdf610c
description: Salesforce provides pre-built flows to manage Institution Doctor accounts. Customize these flows to work with Institution Doctor accounts.
products:
  - Life Sciences
release: "264"
---
# Institution Doctor Account Flows

Salesforce provides pre-built flows to manage Institution Doctor accounts. Customize these flows to work with Institution Doctor accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Here’s the list of flows we ship with the product. See [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US) for more information on the Flow Builder.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:66.66666666666666%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59757e75">Flow</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59757e78">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d59757e75 ">Create Institutional Doctor Accounts</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59757e78 ">
            <p>Automatically creates an Institution Doctor account and its related records, such as
              Contact Point Address, when you select Institutional Doctor Affiliation for a Provider
              Affiliation. These are the details included in the flow.</p>
            <ul>
              <li>A naming template for generated accounts so that the names are clear and consistent. For
                example, HCO name–HCP name.</li>

              <li>Field mappings to specify the fields from the original HCP and HCO accounts that are
                cloned or pulled into new Institution Doctor accounts.</li>

              <li>Formula to generate a phonetic name for Institution Doctor accounts.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d59757e75 ">Validate Institutional Doctor HCP Fields</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59757e78 ">
            <p>Validates the updates made to restricted Institution Doctor-specific HCP fields when a Healthcare
              Provider record is updated. Validates updates for these fields.</p><a name="lsc_customer_engagement_account_management_ins_doc_flows__ul_wb5_khn_x3c"><!-- --></a>
            <ul id="lsc_customer_engagement_account_management_ins_doc_flows__ul_wb5_khn_x3c">
              <li>Record Type ID</li>

              <li>Account ID</li>

              <li>Related Healthcare Provider ID</li>

              <li>Parent Organization Account ID</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d59757e75 ">Validate Institutional Doctor Account Fields</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59757e78 ">
            <p>Validates the updates made to restricted Institution Doctor-specific account fields
              when an account record is updated. Validates updates for these fields.</p><a name="lsc_customer_engagement_account_management_ins_doc_flows__ul_nnr_4hn_x3c"><!-- --></a>
            <ul id="lsc_customer_engagement_account_management_ins_doc_flows__ul_nnr_4hn_x3c">
              <li>Account Name, First Name, or Last Name</li>

              <li>Record Type ID</li>

              <li>Parent Account</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d59757e75 ">Process Expired Provider Affiliations</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59757e78 ">An autolaunched flow that sets the status of Institution Doctor and HCP accounts to inactive if
            the associated provider affiliations have expired. This flow is triggered by a batch
            job.</td>

        </tr>
        <tr class="">
          <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d59757e75 ">Schedule Process Expired Affiliations Batch Job</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59757e78 ">Schedules the batch job that processes expired Provider Affiliation records.</td>

        </tr>
      </tbody>
    </table>