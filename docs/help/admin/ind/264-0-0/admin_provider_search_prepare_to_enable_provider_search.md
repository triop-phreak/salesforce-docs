---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6efd8e164d4e706e6bf61ac27336c2339f556c72fbc73cf03b1ce2a100d4066
title: Enable Data Pipelines for Provider Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_provider_search_prepare_to_enable_provider_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_prepare_to_enable_provider_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f52c806648523db155883d7b1e4a30c1bc18ed12c395a70bbbe659730fd51d8
description: Provider Search uses the Data Processing Engine to transform data from your provider and facility records to a searchable object. Assign the Data Pipelines Base User permission set to the Health Cloud user enabling Provider Search, and then enable Data Pipelines.
products:
  - Health
release: "264"
---
# Enable Data Pipelines for Provider Search

Provider Search uses the Data Processing Engine to transform data from your provider and facility records to a searchable object. Assign the Data Pipelines Base User permission set to the Health Cloud user enabling Provider Search, and then enable Data Pipelines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83575e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83575e66 ">To administer Health Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83575e66 ">Health Cloud Foundation permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83575e66 ">To use Data Processing Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83575e66 ">Data Pipelines Base User permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83575e66 ">To enable Data Pipelines:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83575e66 ">Customize applications user permission</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note If your org existed before Winter '23, you're using legacy Provider Search. Legacy Provider Search doesn’t require data pipelines.

1. From Setup, in the Quick Find box, search for and then select **Users**.
2. Select a user with a System Administrator Profile.
3. In the Permission Set Assignments related list, select **Edit Assignments**, and move the Data Pipelines Base User permission set from the Available Permission Sets list to the Enabled Permission Sets list.
4. Save your work.
5. From Setup, in the Quick Find box, enter Data Pipeline, and then select **Getting Started**.
6. On the Data Pipeline Getting Started page, **Enable** Data Pipeline.

#### See Also

- [_Salesforce Help_: Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [_Salesforce Help_: Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_intro.htm&type=5&language=en_US)
- [_Salesforce Help_: Get Familiar with Salesforce Data Pipelines](https://help.salesforce.com/s/articleView?id=xcloud.sdp_get_familiar.htm&type=5&language=en_US)