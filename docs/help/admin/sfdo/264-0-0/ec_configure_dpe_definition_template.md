---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f2612b976e4d5ea0944ba2ee0e835334e60dca1d102f9d063f51f12776c8e84
title: Clone and Turn on the Maintain Searchable Campus Data Data Processing Engine Definition Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_configure_dpe_definition_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_dpe_definition_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f1d118cf879ddad51fd9b57b656da8ccd22f7d53587424e28a0761f6c192845
description: The Maintain Searchable Campus Data Data Processing Engine definition template creates and maintains educational institution searchable profiles so that your data shows in Criteria-Based Search and Filter. The Data Processing Engine job updates educational institution searchable profile records and deletes them if these records no longer meet the job definition’s filtering criteria.
products:
  - Education
release: "264"
---
# Clone and Turn on the Maintain Searchable Campus Data Data Processing Engine Definition Template

The Maintain Searchable Campus Data Data Processing Engine definition template creates and maintains educational institution searchable profiles so that your data shows in Criteria-Based Search and Filter. The Data Processing Engine job updates educational institution searchable profile records and deletes them if these records no longer meet the job definition’s filtering criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Unlimited</strong>, <strong class="uicontrol">Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31504e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31504e74 ">To configure Data Processing Engine definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31504e74 ">
              <ul>
                <li>Education Cloud Full Access</li>

                <li>Customize Application</li>

                <li>Modify All Data</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you start:

- [Enable Program and Benefit Management](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_prereqs.htm&type=5&language=en_US) so that the Data Processing Engine definition can access support and benefit management objects, even if your org doesn’t explicitly use Program and Benefit Management.
- [Enable State and Country/Territory Picklists](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklist_enable.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Data Processing Engine and then select **Data Processing Engine**.
2. In the All Data Processing Engine Definitions view, select **Maintain Searchable Campus Data**, and then save it as a new Data Processing Engine definition.
3. Accept all default configurations and save them, and then activate your new Data Processing Engine definition.

Run the activated Data Processing Engine definition by using a flow or from the definitions view. Data Processing Engine jobs are subject to daily or monthly limits. See [Transform Education Cloud Data with Data Processing Engine](https://help.salesforce.com/s/articleView?id=sfdo.ec_transform_education_cloud_data_with_data_processing_engine.htm&release=264.0.0&type=5 "Use Data Processing Engine (DPE) to transform the data that's available in your Salesforce org and write back the transformation results as new or updated records. For example, you can use DPE and flows to set up and maintain person public profile records for your alumni community.").