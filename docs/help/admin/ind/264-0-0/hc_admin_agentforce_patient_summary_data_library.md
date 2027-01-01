---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a410ddf54a51626ebddb4b94dc099bf9f3a71b1dbcedca2a61b7464e399d52cf
title: Set Up a Data Library for Patient Healthcare Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_agentforce_patient_summary_data_library.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_patient_summary_data_library.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9e827b7cc03fe3cb7c843c18bc7e341fb15e59d2288bb5f55b6c86f220562c6
description: Create a data library with information on healthcare services and assign the library to your agent. A data library is a trusted data source that personalizes answers and improves your agent’s response accuracy. Agentforce uses the data library as the source and provides patient-centric, real-time recommendations for healthcare services to healthcare professionals.
products:
  - Health
release: "264"
---
# Set Up a Data Library for Patient Healthcare Recommendations

Create a data library with information on healthcare services and assign the library to your agent. A data library is a trusted data source that personalizes answers and improves your agent’s response accuracy. Agentforce uses the data library as the source and provides patient-centric, real-time recommendations for healthcare services to healthcare professionals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87616e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87616e66 ">To add a data library: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87616e66 ">
              <p>Data Cloud Architect</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage AI Agents OR Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- [Verify that Data 360 is provisioned and set up in your org](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up.htm&type=5&language=en_US)
- Prepare the source document with information on healthcare services and make sure that the data follows best practices. See [Prepare your data](https://help.salesforce.com/s/articleView?id=ai.data_library_prepare.htm&type=5&language=en_US).

1. [Create a data library](https://help.salesforce.com/s/articleView?id=ai.data_library_create.htm&language=en_US&type=5).
2. [Choose your data source for the library](https://help.salesforce.com/s/articleView?id=ai.data_library_choose_data_source.htm&type=5&language=en_US).
3. [Connect the data library](https://help.salesforce.com/s/articleView?id=ai.data_library_assign.htm&type=5&language=en_US) to the agent that you created for patient healthcare.
4. Save your changes.

#### See Also

- [_Salesforce Help_: Agentforce for Patient Healthcare](https://help.salesforce.com/s/articleView?id=ind.hc_agentforce_patient_healthcare.htm&type=5&language=en_US)
- [_Salesforce Help_: Summarize Patient Healthcare Details Agent Action](https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_summarize_healthcare_details.htm&type=5&language=en_US)