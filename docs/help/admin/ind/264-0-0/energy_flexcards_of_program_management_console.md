---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2589524008275eed3f837d1e971538070546e0036f7cbc1e3dec047a66bf4324
title: Program Management Console FlexCards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_flexcards_of_program_management_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_flexcards_of_program_management_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02e1b22d188e90d44b78c3ce0563800c27b92fdaac3271d205298808d07643e4
description: Learn what OmniStudio FlexCards are used in Program Management Console.
products:
  - Energy and Utilities
release: "264"
---
# Program Management Console FlexCards

Learn what OmniStudio FlexCards are used in Program Management Console.

To see the list of OmniStudio FlexCards used in Program Management Console, from the App Launcher, go to OmniStudio FlexCards. Then, in the Find in page box, enter EnergyUtilitiesPMC.

When you need to customize the FlexCards, you can refer to these detailed descriptions of each FlexCard and the elements used.

## Program Name

![Program Name FlexCard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/energy_pmc_progname.png)

 
| FlexCard | Data Source |
| --- | --- |
| EnergyUtilitiesPMCApplicationNameHeader | None |

## Program Summary

![Program Summary FlexCard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/energy_pcm_progsummary.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note Program Summary, Application Status, and Overall Energy Savings are within the container FlexCard: EnergyUtilitiesPMCMainContainer.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92415e112">Parent FlexCard</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92415e115">Child FlexCards</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92415e118">Data Source</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parent FlexCard" class="slds-cell-wrap" style="vertical-align:top;" headers="d92415e112 ">
              <p style="margin-bottom:0;">EnergyUtilitiesPMCProgramSummary</p>
            </td>

            <td data-label="Child FlexCards" class="slds-cell-wrap" style="vertical-align:top;" headers="d92415e115 ">
              <p>EnergyUtilitiesPMCDaysLeft</p>
              <p>EnergyUtilitiesPMCApplicationMetrics</p>
              <p style="margin-bottom:0;">EnergyUtilitiesPMCIndicator</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d92415e118 ">
              <p style="margin-bottom:0;">Integration Procedure: EnergyUtilitiesPMC_RetrieveDashboardData</p>
            </td>

          </tr>
        </tbody>
      </table>

## Application Status Chart

![Application Status Chart FlexCard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/energy_pmc_applstatus.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note Program Summary, Application Status, and Overall Energy Savings are within the the container FlexCard: EnergyUtilitiesPMCMainContainer.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92415e187">Parent FlexCard</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92415e190">Child FlexCards</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92415e193">Data Source</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parent FlexCard" class="slds-cell-wrap" style="vertical-align:top;" headers="d92415e187 ">
              <p style="margin-bottom:0;">EnergyUtilitiesPMCApplicationsStatusChart</p>
            </td>

            <td data-label="Child FlexCards" class="slds-cell-wrap" style="vertical-align:top;" headers="d92415e190 ">
              <p>EnergyUtilitiesPMCEnergySavingsChartData</p>
              <p style="margin-bottom:0;">EnergyUtilitiesPMCEnergySavingsChartSummary</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d92415e193 ">
              <p style="margin-bottom:0;">Integration Procedure: EnergyUtilitiesPMC_RetrieveDashboardData</p>
            </td>

          </tr>
        </tbody>
      </table>

## Overall Energy Savings

![Overall Energy Savings FlexCard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/energy_pcm_overallenesavings.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note Program Summary, Application Status, and Overall Energy Savings are within the container FlexCard: EnergyUtilitiesPMCMainContainer.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92415e259">Parent FlexCard</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92415e262">Child FlexCards</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92415e265">Data Source</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parent FlexCard" class="slds-cell-wrap" style="vertical-align:top;" headers="d92415e259 ">
              <p style="margin-bottom:0;">EnergyUtilitiesPMCOverallEnergySavingChart</p>
            </td>

            <td data-label="Child FlexCards" class="slds-cell-wrap" style="vertical-align:top;" headers="d92415e262 ">
              <p>EnergyUtilitiesPMCEnergySavingsChartData</p>
              <p style="margin-bottom:0;">EnergyUtilitiesPMCEnergySavingsChartSummary</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d92415e265 ">
              <p style="margin-bottom:0;">Integration Procedure: EnergyUtilitiesPMC_RetrieveDashboardData</p>
            </td>

          </tr>
        </tbody>
      </table>

## Program Details

![Program Details FlexCard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/energy_pcm_progdetails.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92415e329">Parent FlexCard</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92415e332">Child FlexCards</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92415e335">Data Source</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parent FlexCard" class="slds-cell-wrap" style="vertical-align:top;" headers="d92415e329 ">
              <p style="margin-bottom:0;">EnergyUtilitiesPMCLeftPanelContainer</p>
            </td>

            <td data-label="Child FlexCards" class="slds-cell-wrap" style="vertical-align:top;" headers="d92415e332 ">
              <p>EnergyUtilitiesPMCProgramDetail</p>
              <p style="margin-bottom:0;">EnergyUtilitiesPMCProgramMeasure</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d92415e335 ">
              <p style="margin-bottom:0;">Integration Procedure: EnergyUtilitiesPMC_GetProgramDetails</p>
            </td>

          </tr>
        </tbody>
      </table>

## Individual Application Header

![Individual Application Header FlexCard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/energy_pmc_indvapphead.png)

 
| FlexCard | Data Source |
| --- | --- |
| EnergyUtilitiesPMCIndividualApplicationHeader | EnergyUtilitiesPMC\_GetHeaderDetailsForApplication |

## Individual Application Details

![Individual Application Details FlexCard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/energy_pmc_indvappdet.png)

 
| FlexCard | Data Source |
| --- | --- |
| EnergyUtilitiesPMCIndividualApplicationDetails | EnergyUtilitiesPMC\_GetApplicationDetails |