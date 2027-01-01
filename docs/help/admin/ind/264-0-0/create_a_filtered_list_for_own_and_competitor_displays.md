---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0dd532cb65db9601c747df514366453c6d5c7364296106f7ca54a2e57a89001
title: Create a Filtered List for Product Displays
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_a_filtered_list_for_own_and_competitor_displays.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_a_filtered_list_for_own_and_competitor_displays.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b7ed156fb4c4fa6cfd4424c758aadae410195e1840965ca977afeab4de2aa7a
description: Create filtered lists in print layout to show the product displays of manufacturer and competitors in a store. You can see details, such as the name and description of the products, and the number of competitor displays.
products:
  - Consumer Goods
release: "264"
---
# Create a Filtered List for Product Displays

Create filtered lists in print layout to show the product displays of manufacturer and competitors in a store. You can see details, such as the name and description of the products, and the number of competitor displays.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72886e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72886e63 ">To create a filtered list for own and competitor displays:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72886e63 ">CG Cloud Developer AND Admin</td>

          </tr>
        </tbody>
      </table>

1. Open Visual Studio Code-based Modeler.
2. In your Modeler workspace, enter this code snippet in the Report Layout section of the MyDisplayPDF.printlayoutv2.xml contract located at $workspace/src/MyDisplay/PL/MyDisplayPDF.
    
    ```
    <!-- Own Displays -->
    <h2 alignment="center">{{Labels::OwnDisplaysId; defaultLabel=Own Displays}}</h2>
    <table tableLayout="headerLineOnly" name="OwnDisplayTable">
      <thead>
        <tr>
          <th width="150">{{Labels::OwnDisplayNameId; defaultLabel=Name}}</th>
          <th width="250">{{Labels::OwnDisplayDescriptionId; defaultLabel=Description}}</th>
          <th width="100">{{Labels::OwnDisplayCompetitorId; defaultLabel=Competitor Display}}</th>
        </tr>
      </thead>
      <tbody>
        <each name="itemsEach" value="{{Declarations::loDisplays}}">
          <filters>
            <filter fieldName="competitorDisplay" value="0" operator="EQ" />
          </filters>
          <tr>
            <td>{{.name}}</td>
            <td>{{.description}}</td>
            <td>{{.competitorDisplay}}</td>
          </tr>
        </each>
      </tbody>
    </table>
    
    
    <!--Competitor Displays -->
    <h2 alignment="center">{{Labels::CompetitorDisplaysId; defaultLabel=Competitor Displays}}</h2>
    <table tableLayout="headerLineOnly" name="OwnDisplayTable">
      <thead>
        <tr>
          <th width="150">{{Labels::CompetitorDisplayNameId; defaultLabel=Name}}</th>
          <th width="250">{{Labels::CompetitorDisplayDescriptionId; defaultLabel=Description}}</th>
          <th width="100">{{Labels::CompetitorDisplayCompetitorId; defaultLabel=Competitor Display}}</th>
        </tr>
      </thead>
      <tbody>
        <each name="itemsEach" value="{{Declarations::loDisplays}}">
          <filters>
            <filter fieldName="competitorDisplay" value="1" operator="EQ" />
          </filters>
          <tr>
            <td>{{.name}}</td>
            <td>{{.description}}</td>
            <td>{{.competitorDisplay}}</td>
          </tr>
        </each>
      </tbody>
    </table>
    ```
3. Save your changes.
4. To check for validation errors, build your contracts by running `sf mdl build`.