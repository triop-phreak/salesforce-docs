---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ccd3f71706f6c9db2106d9cbb361ee5a791c44b12d9630672896e5b11625a80
title: Data Model Updates for Vlocity Insurance Industries Extension Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_data_model_updates_for_vlocity_insurance_industriesextension_spring22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_data_model_updates_for_vlocity_insurance_industriesextension_spring22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9921af91f9679e3f105eaecd9e8ede8feda54ba034437ca1d78c9cd5ff44b18
description: This section provides a list of new data model objects and enhanced data model objects for this release.
products:
  - Insurance
release: "264"
---
# Data Model Updates for Vlocity Insurance Industries Extension Spring '22

This section provides a list of new data model objects and enhanced data model objects for this release.

## Enhanced Data Model Objects

We added fields and made other enhancements to these objects for this release:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175458e42">
              <p style="margin-bottom:0;">Enhanced Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d175458e48">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Enhanced Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d175458e42 ">
              <p style="margin-bottom:0;">Insurance Policy Term</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175458e48 ">
              <p id="insurance_t_data_model_updates_for_vlocity_insurance_industriesextension_spring22__uuid-7cdc2b5e-87ea-61b9-7ce3-83d04bc99276_para-idm3281645007310133"><a name="insurance_t_data_model_updates_for_vlocity_insurance_industriesextension_spring22__uuid-7cdc2b5e-87ea-61b9-7ce3-83d04bc99276_para-idm3281645007310133"><!-- --></a>This object includes the following new fields:</p>
              <ul>
                <li>
                  <p>Term Duration Type: The type of
                    time period measured for the duration. Possible values include:
                    Lifetime, Duration, Rolling, Policy Term.</p>
                </li>

                <li>
                  <p>Term Duration Unit of Measure: The
                    type of time measurement used for the duration. Possible values include:
                    Day, Month.</p>
                </li>

                <li>
                  <p>Term Duration Value: The amount of
                    time measured for the duration. </p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d175458e42 ">
              <p style="margin-bottom:0;">Insurance Policy Term Tracking Entry</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d175458e48 ">
              <p>This object includes the following new fields:</p><a name="insurance_t_data_model_updates_for_vlocity_insurance_industriesextension_spring22__uuid-7cdc2b5e-87ea-61b9-7ce3-83d04bc99276_itemizedlist-idm3283290014620264"><!-- --></a>
              <ul id="insurance_t_data_model_updates_for_vlocity_insurance_industriesextension_spring22__uuid-7cdc2b5e-87ea-61b9-7ce3-83d04bc99276_itemizedlist-idm3283290014620264">
                <li id="insurance_t_data_model_updates_for_vlocity_insurance_industriesextension_spring22__uuid-7cdc2b5e-87ea-61b9-7ce3-83d04bc99276_listitem-idm3284935021930395"><a name="insurance_t_data_model_updates_for_vlocity_insurance_industriesextension_spring22__uuid-7cdc2b5e-87ea-61b9-7ce3-83d04bc99276_listitem-idm3284935021930395"><!-- --></a>
                  <p>Total Used Amount: The total
                    monetary amount accumulated for a benefit with a lifetime term duration
                    type.</p>
                </li>

                <li id="insurance_t_data_model_updates_for_vlocity_insurance_industriesextension_spring22__uuid-7cdc2b5e-87ea-61b9-7ce3-83d04bc99276_listitem-idm3286580029240526"><a name="insurance_t_data_model_updates_for_vlocity_insurance_industriesextension_spring22__uuid-7cdc2b5e-87ea-61b9-7ce3-83d04bc99276_listitem-idm3286580029240526"><!-- --></a>
                  <p>Total Used Value: The total number
                    of units accumulated for a benefit with a lifetime term duration
                    type.</p>
                </li>

                <li>
                  <p>Usage Date: The claim loss date
                    used to evaluate whether a loss is within the duration period. </p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>