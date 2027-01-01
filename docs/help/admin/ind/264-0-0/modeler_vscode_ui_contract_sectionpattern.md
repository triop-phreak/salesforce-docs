---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c648ccbc035ec2abb9d5dbefb917b61673307165172d3cda4370f4f05d717245
title: sectionPattern Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ui_contract_sectionpattern.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_contract_sectionpattern.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9148f58e04a9ef33f50aea08690f2747a4bd7f7eb086606669e3b1072879b7b1
description: Use sectionPattern to define the pattern to use for a section.
products:
  - Consumer Goods
release: "264"
---
# sectionPattern Control

Use sectionPattern to define the pattern to use for a section.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

See the values available for the `sectionPattern` attributes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24014e70">sectionPattern</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24014e73">areaPattern</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24014e76">Mandatory areaName</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24014e79">Note</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="sectionPattern" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d24014e70 ">DashboardSection</td>

            <td data-label="areaPattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d24014e73 ">welcomeArea</td>

            <td data-label="Mandatory areaName" class="slds-cell-wrap" style="vertical-align:top;" headers="d24014e76 ">WelcomeArea</td>

            <td data-label="Note" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d24014e79 ">The <code>DashboardSection</code> is only for the
              main menu page, and it contains two elements: the "Welcome" area and the area with the
              button grid.</td>

          </tr>
          <tr class="">
            <td data-label="areaPattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d24014e73 ">buttonGridArea</td>

            <td data-label="Mandatory areaName" class="slds-cell-wrap" style="vertical-align:top;" headers="d24014e76 ">ButtonGridArea</td>

          </tr>
          <tr class="">
            <td data-label="sectionPattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d24014e70 ">LoginSection</td>

            <td data-label="areaPattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d24014e73 ">GroupedElementsArea</td>

            <td data-label="Mandatory areaName" class="slds-cell-wrap" style="vertical-align:top;" headers="d24014e76 ">
              <p>LoginArea</p>
              <p style="margin-bottom:0;">InfoArea</p>
            </td>

            <td data-label="Note" class="slds-cell-wrap" style="vertical-align:top;" headers="d24014e79 ">The LoginSection defines the pattern for the login screen.</td>

          </tr>
          <tr class="">
            <td data-label="sectionPattern" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d24014e70 ">FilteredViewAreaSection</td>

            <td data-label="areaPattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d24014e73 ">FilterElementArea</td>

            <td data-label="Mandatory areaName" class="slds-cell-wrap" style="vertical-align:top;" headers="d24014e76 ">filterArea</td>

            <td data-label="Note" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d24014e79 ">The <code>FilteredViewAreaSection</code> is
              similar to the master detail section page, but it’s basically for linked grids rather than
              the overview/detail relationship. A change to the data in filterArea filters the data in the
              data source of viewArea.</td>

          </tr>
          <tr class="">
            <td data-label="areaPattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d24014e73 ">
              <p> SingleElementArea </p>
              <p>&lt;or&gt;</p>
              <p style="margin-bottom:0;">GroupedElementsArea</p>
            </td>

            <td data-label="Mandatory areaName" class="slds-cell-wrap" style="vertical-align:top;" headers="d24014e76 ">viewArea</td>

          </tr>
          <tr class="">
            <td data-label="sectionPattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d24014e70 ">SingleAreaSection</td>

            <td data-label="areaPattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d24014e73 ">
              <p>SingleElementArea</p>
              <p>&lt;or&gt;</p>
              <p style="margin-bottom:0;">GroupedElementsArea</p>
            </td>

            <td data-label="Mandatory areaName" class="slds-cell-wrap" style="vertical-align:top;" headers="d24014e76 ">mainArea</td>

            <td data-label="Note" class="slds-cell-wrap" style="vertical-align:top;" headers="d24014e79 ">The single area section pattern contains just a single area named <code>MainArea</code> inside the section. No additional logic is contained
              in this pattern.</td>

          </tr>
          <tr class="">
            <td data-label="sectionPattern" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d24014e70 ">TabbedViewAreaSection</td>

            <td data-label="areaPattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d24014e73 ">TabElementArea</td>

            <td data-label="Mandatory areaName" class="slds-cell-wrap" style="vertical-align:top;" headers="d24014e76 ">tabArea</td>

            <td data-label="Note" class="slds-cell-wrap" style="vertical-align:top;" headers="d24014e79 ">Needs an <code>areaPattern</code> of type <code>TabElementArea</code>.</td>

          </tr>
          <tr class="">
            <td data-label="areaPattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d24014e73 ">
              <p>Per tab: MultiArea
              </p>
              <p>&lt;or&gt;</p>
              <p>SingleElementArea</p>
              <p>&lt;or&gt;</p>
              <p style="margin-bottom:0;">GroupedElementsArea</p>
            </td>

            <td data-label="Mandatory areaName" class="slds-cell-wrap" style="vertical-align:top;" headers="d24014e76 ">&lt;Area for each tab&gt;</td>

            <td data-label="Note" class="slds-cell-wrap" style="vertical-align:top;" headers="d24014e79 ">—</td>

          </tr>
        </tbody>
      </table>