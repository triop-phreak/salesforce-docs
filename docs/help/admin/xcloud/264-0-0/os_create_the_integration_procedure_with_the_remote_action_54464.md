---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e9dbe391e7716074c9fa1022bcf463da670c2b6e3ed7ee511f07b2812f778c4
title: Create the Integration Procedure with the Remote Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_the_integration_procedure_with_the_remote_action_54464.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_integration_procedure_with_the_remote_action_54464.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fed5b0be6021152e8a087a4e74f7da306a58ae5a5e695757f955f6904c04a8ee
description: An Integration Procedure retrieves and reserializes the value of a name variable from the TestReserializeApex Apex class.
products:
  - Omnistudio
release: "264"
---
# Create the Integration Procedure with the Remote Action

An Integration Procedure retrieves and reserializes the value of a `name` variable from the TestReserializeApex Apex class.

The Integration Procedure has these components:

- A Remote Action, named ReserializeApex
- A Set Values component, named ReserializeApexFunction
- A Set Values component, named MyName
- A Response Action, named ResponseAction1

To build this Integration Procedure:

1. Create a new Integration Procedure.
2. Add a Remote Action component with these settings.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69992e91">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69992e97">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e91 ">
                  <p style="margin-bottom:0;">Element Name</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e97 ">
                  <p style="margin-bottom:0;">ReserializeApex</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e91 ">
                  <p style="margin-bottom:0;">Remote Class</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e97 ">
                  <p style="margin-bottom:0;">TestReserializeApex</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e91 ">
                  <p style="margin-bottom:0;">Remote Method</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e97 ">
                  <p style="margin-bottom:0;">random</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e91 ">
                  <p style="margin-bottom:0;">Remote Options, Key</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e97 ">
                  <p style="margin-bottom:0;">reserialize</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e91 ">
                  <p style="margin-bottom:0;">Remote Options, Value</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e97 ">
                  <p style="margin-bottom:0;">false</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    A **Remote Method** value is required, but it can be anything, because this Integration Procedure doesn't invoke a method.
    
    A step in the test of this Integration Procedure will ask you to change the **Remote Options Value**.
3. Add a Set Values component into the Structure panel and configure it with these settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69992e216">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69992e222">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e216 ">
                  <p style="margin-bottom:0;">Element Name</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e222 ">
                  <p style="margin-bottom:0;">ReserializeApexFunction</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e216 ">
                  <p style="margin-bottom:0;">Element Value Map, Element Name</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e222 ">
                  <p style="margin-bottom:0;">result</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e216 ">
                  <p style="margin-bottom:0;">Element Value Map, Value</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e222 ">
                  <p style="margin-bottom:0;">=RESERIALIZE(%ReserializeApex%)</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e216 ">
                  <p style="margin-bottom:0;">Response JSON Path</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e222 ">
                  <p style="margin-bottom:0;">result</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e216 ">
                  <p style="margin-bottom:0;">Response JSON Node</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e222 ">
                  <p style="margin-bottom:0;">ReserializeApex</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Add another Set Values component into the Structure panel and configure it with these settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69992e329">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69992e335">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e329 ">
                  <p style="margin-bottom:0;">Element Name</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e335 ">
                  <p style="margin-bottom:0;">MyName</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e329 ">
                  <p style="margin-bottom:0;">Element Value Map, Element Name</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e335 ">
                  <p style="margin-bottom:0;">Full Name</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e329 ">
                  <p style="margin-bottom:0;">Element Value Map, Value</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d69992e335 ">
                  <p style="margin-bottom:0;">%ReserializeApex:result:name%</p>
                </td>

              </tr>
            </tbody>
          </table>
5. Add a Response Action component into the Structure panel and select **Return entire JSON output**. If you’re using the designer on a managed package, select **Return Full Data JSON**.

What’s next: [Test the Integration Procedure with the Remote Action](https://help.salesforce.com/s/articleView?id=xcloud.os_test_the_integration_procedure_with_the_remote_action_54613.htm&release=264.0.0&type=5 "After you have created the example Integration Procedure with the Remote Action, the final task is to test it.").