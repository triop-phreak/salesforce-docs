---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a198136c04d5665c6112cfc8d0f3c5adf1b98b52c805a592807c861a48c4d5ab
title: Create a Cockpit Card to Show the Competitor Rate Chart
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_a_cockpit_card_to_show_the_competitor_rate_chart.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_a_cockpit_card_to_show_the_competitor_rate_chart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8bdd6f9ffbfc031bbcb03d574cd3c5110f7bf3124623fef91371402768f958e
description: The Competitor Rate chart on the Your Day screen of the CG offline mobile app shows the percentage of competitor products from the displayed products in a store. In the Modeler workspace, integrate the UIPluginV2 contract into the cockpit card to show the Competitor Rate chart.
products:
  - Consumer Goods
release: "264"
---
# Create a Cockpit Card to Show the Competitor Rate Chart

The Competitor Rate chart on the Your Day screen of the CG offline mobile app shows the percentage of competitor products from the displayed products in a store. In the Modeler workspace, integrate the UIPluginV2 contract into the cockpit card to show the Competitor Rate chart.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62378e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62378e63 ">To create a cockpit card to show the competitor rate chart:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62378e63 ">CG Cloud Developer, Admin</td>

          </tr>
        </tbody>
      </table>

1. In your Modeler workspace, add a CardContainer control called `CardDisplayReport` to the Card Area in the Application\_CockpitUI.userinterface.xml contract.
    
    ```
    <!-- Reporting Card START -->
    <CardContainer name="CardDisplayReport">
      <Bindings>
        <Resource target="Title" type="Label" id="ReportingDislpayCardTitle" defaultLabel="Displays" />
        <Resource target="Information" type="Label" id="ReportingDisplayCardInformation" defaultLabel="Competitor Rate" />
        <Binding target="IsReadyToLoad" type="Text" binding="ProcessContext::CardDisplayReport_DataLoaded" bindingMode="ONE_WAY" />
      </Bindings>
      <VisibilityRoles allRoles="true" />
      <Events>
        <LoadContainerData event="CardDisplayReport_loadData" />
      </Events>
      <UIPluginV2 name="MyCardDisplayReportUiPluginV2" uiPlugin="MyCardDisplayReportUiPluginV2">
        <Bindings>
          <Binding target="competitorRate" type="Text" binding="ProcessContext::CardDisplayReport_CompetitorRate" bindingMode="ONE_WAY" />
        </Bindings>
      </UIPluginV2>
    </CardContainer>
    <!-- Reporting Card END -->
    ```
2. Define the declarations for Competitor Rate Cockpit Card in the Application\_CockpitProcess.processflow.xml contract.
    
    ```
    <!-- Card DisplayReport -->
    <Declaration name="CardDisplayReport_DisplayList" type="LoMyDisplays"/>
    <Declaration name="CardDisplayReport_DataLoaded" type="DomBool"/>
    <Declaration name="CardDisplayReport_CompetitorRate" type="DomDecimal" />
    ```
3. To load data to the report, configure Event handler in the ShowCockpit action section of the Application\_CockpitProcess.processflow.xml contract.
    
    ```
    <!-- Card: DisplayReport -->
    <Event name="CardDisplayReport_loadData" action="CardDisplayReport_loadData" />
    ```
4. To load the list object and calculate the competitor rate, define the required actions in the Application\_CockpitProcess.processflow.xml contract.
    
    ```
    <!-- Card: Display Reports START-->
    <Action name="CardDisplayReport_loadData" actionType="LOAD" type="LoMyDisplays" >
      <Return name="ProcessContext::CardDisplayReport_DisplayList" />
      <TransitionTo action="CardDisplayReport_getCompetitorRate"/>
    </Action>
    <Action name="CardDisplayReport_getCompetitorRate" actionType="LOGIC" call="ProcessContext::CardDisplayReport_DisplayList.myGetCompetitorRate">
      <Parameters/>
      <Return name="ProcessContext::CardDisplayReport_CompetitorRate" />
      <TransitionTo action="CardDisplayReport_setDataLoaded"/>
    </Action>
    <Action name="CardDisplayReport_setDataLoaded" actionType="LOGIC" call="Utils.identity">
      <Parameters>
        <Input name="value" value="1" type="Literal" />
      </Parameters>
      <Return name="ProcessContext::CardDisplayReport_DataLoaded" />
    </Action>
    <!-- Card: Display Reports END→
    ```
5. Save your changes.