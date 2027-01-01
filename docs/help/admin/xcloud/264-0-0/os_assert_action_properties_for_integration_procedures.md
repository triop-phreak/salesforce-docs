---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2669d1c0eca52fc564bb09be597899fa1a36e792a1e7386cb00bdb115d56d0d
title: Assert Action Properties for Integration Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_assert_action_properties_for_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_assert_action_properties_for_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f09f7243a6b36a08e4ee514f217a8826a951c8c9c8957e251073c836a82cc90
description: For the managed package runtime, these properties are unique to or function in a unique manner in Assert Actions. The Assert Action compares the expected and actual results of a Test Procedure using an expression that evaluates to true or false.
products:
  - Omnistudio
release: "264"
---
# Assert Action Properties for Integration Procedures (Managed Package)

For the managed package runtime, these properties are unique to or function in a unique manner in Assert Actions. The Assert Action compares the expected and actual results of a Test Procedure using an expression that evaluates to true or false.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d310178e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d310178e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d310178e46 ">
            <p style="margin-bottom:0;">Assert Conditional Formula</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d310178e52 ">
            <p style="margin-bottom:0;">Expression that tests results of previous steps and evaluates to true or false. If the result is false, the <samp class="parmname">assertResult</samp> for the Assert Action is set to <code>false</code>. This sets the <samp class="parmname">testResult</samp> for the Test Procedure to <code>failed</code>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d310178e46 ">
            <p style="margin-bottom:0;">Assert Failure Message</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d310178e52 ">
            <p style="margin-bottom:0;">Message that explains why the test failed.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d310178e46 ">
            <p style="margin-bottom:0;">Fail Test On Assert</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d310178e52 ">
            <p>If checked, the Test Procedure stops and returns the result of the transaction if the Assert Conditional Formula evaluates to false.</p>
            <p style="margin-bottom:0;">If not checked, the Test Procedure continues running even if the Assert Conditional Formula evaluates to false.</p>
          </td>

        </tr>
      </tbody>
    </table>