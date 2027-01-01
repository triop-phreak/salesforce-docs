---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bb42b483b044e74dcf09d11cba342ccfbf9cfe528164698afff5451dfa150a8
title: Load Default Fields Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_load_default_fields_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_load_default_fields_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3bdeed04bd3cb3264afca2360454f3cbb4f0b8b5ef3f1f3cb6ec988172b7e92
description: This job loads out of box object and field configurations for multilanguage support. However, this job does not remove any data you added.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Load Default Fields Configurations

This job loads out of box object and field configurations for multilanguage support. However, this job does not remove any data you added.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d369606e32">
            <p style="margin-bottom:0;">Applies to</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d369606e38">
            <p style="margin-bottom:0;">Summer '18 and later</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d369606e32 ">
            <p style="margin-bottom:0;">Where to Run this Job</p>
          </td>

          <td data-label="Summer '18 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d369606e38 ">
            <p>From the Vlocity CMT Administration page:</p><a name="comms_load_default_fields_configurations__uuid-cd61342e-f91c-ccf0-6743-a5df5723476b_procedure-idm231801826574462"><!-- --></a>
            <ol id="comms_load_default_fields_configurations__uuid-cd61342e-f91c-ccf0-6743-a5df5723476b_procedure-idm231801826574462">
              <li>
                <p>Click&nbsp;Multilanguage Support
                  Jobs.</p>
              </li>

              <li>
                <p>Click the&nbsp;Start&nbsp;button
                  beside&nbsp;LOAD DEFAULT FIELDS
                  CONFIGURATIONS.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d369606e32 ">
            <p style="margin-bottom:0;">Risks of Running This Job</p>
          </td>

          <td data-label="Summer '18 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d369606e38 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d369606e32 ">
            <p style="margin-bottom:0;">When Not to Run This Job</p>
          </td>

          <td data-label="Summer '18 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d369606e38 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d369606e32 ">
            <p style="margin-bottom:0;">When to Run This Job</p>
          </td>

          <td data-label="Summer '18 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d369606e38 ">
            <p>This job must be run:</p>
            <ul>
              <li>
                <p>They very first time you are deploying translation.</p>
              </li>

              <li>
                <p>Whenever there is a change to Multilanguage Field Setup.</p>
              </li>

              <li>
                <p>To restore any fields you have accidently deleted.</p>
              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>