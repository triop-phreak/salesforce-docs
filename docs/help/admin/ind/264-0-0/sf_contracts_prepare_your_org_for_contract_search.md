---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1324ea47497055d811718107da958768c0c5e24900d1ed0a517a95194cf0baa2
title: Prepare Your Org for Contract Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_prepare_your_org_for_contract_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_prepare_your_org_for_contract_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82698366d9c41908bf3f2d83b62db6be116b2f33e31b643a5751ad35bacfda0d
description: To prepare your org, enable Data Cloud, assign the required permission sets, and turn on Einstein Generative AI.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Prepare Your Org for Contract Search

To prepare your org, enable Data Cloud, assign the required permission sets, and turn on Einstein Generative AI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37694e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37694e69 ">To configure contract search:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37694e69 ">
              <p>Data Cloud Architect [Home Org] </p>
              <p>OR</p>
              <p>Data Cloud One [Companion Org]</p>
              <p> AND
              </p>
              <p>CLM Admin User</p>
              <p> AND </p>
              <p style="margin-bottom:0;">Contracts AI User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Enable Salesforce Contracts to support contract document ingestion. See [Enable Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_turn_on_salesforce_contracts.htm&type=5&language=en_US).
2. Turn on Data Cloud to ingest and index contract data. See [Turn On Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US).
3. Assign Data Cloud Architect, CLM Admin User, Contracts AI User, and Prompt Template Manager permission sets to admins to use contract search. See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).
4. Assign CLM Runtime User, Contracts AI User, and Prompt Template User permission sets to users who need access to contract search. See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).
5. Enable Einstein Generative AI to support natural language search. See [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).
6. Make sure Check In Document File Type and Auto Generate Doc File Type are set to Word, PDF. See [Contract Type Config Settings](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_type_config_settings.htm&type=5&language=en_US).

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [Data Cloud Limits and Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm&type=5&language=en_US)
- [Contract Search Limitations](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_search_limitations.htm&type=5&language=en_US)