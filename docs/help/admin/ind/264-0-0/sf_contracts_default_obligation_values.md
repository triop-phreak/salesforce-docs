---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 764e883cc667a263943feeb539bcfca207e3314882f7c1f73c1b262a0f174874
title: Default Obligation Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_default_obligation_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_default_obligation_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 765bd01e3dfdaa3cc11597031d14650ee15b14186b7071ec9aad5abeea1f7c99
description: The default obligation management includes predefined states, status and supported obligation parties for obligations.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Default Obligation Values

The default obligation management includes predefined states, status and supported obligation parties for obligations.

Obligation fields and their default values that support obligation management.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:15%">
          <col style="width:30%">
          <col style="width:55.00000000000001%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11314e43">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11314e46">Values</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11314e49">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11314e43 ">State</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d11314e46 ">
              <ul>
                <li>
                  <p>On Hold</p>
                </li>

                <li>
                  <p>Active</p>
                </li>

                <li>
                  <p>Inactive</p>
                </li>

                <li>
                  <p>Expired</p>
                </li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11314e49 ">Specifies the state of the obligation.
              You can configure additional obligation state values. The
              default values are On Hold, Inactive, Active, and
              Expired.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11314e43 ">Status</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d11314e46 ">
              <ul>
                <li>
                  <p>Compliant</p>
                </li>

                <li>
                  <p>Non-Compliant</p>
                </li>

                <li>
                  <p>At Risk</p>
                </li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11314e49 ">Specifies the status of the
              obligation.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11314e43 ">Party</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d11314e46 ">
              <ul>
                <li>
                  <p>First Party</p>
                </li>

                <li>
                  <p>Other Party</p>
                </li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11314e49 ">Specifies the party who executes or
              delivers the obligation.</td>

          </tr>
        </tbody>
      </table>

## See Also

[Create Obligation Status Picklist Value](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_obligation_status_picklist_value.htm&release=264.0.0&type=5 "The default obligation statuses are Compliant, Non-Compliant, and At Risk. Configure additional custom obligation statuses. These custom obligation statuses are available when you create and update any obligation.")