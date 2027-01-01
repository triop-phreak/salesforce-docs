---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7645153e04025a34c2aaaf9ee2be62cc57fc7b235095c6d24fdfe8e3003d5bb8
title: "Usecase: Modify an Order Report and Generate PDF Preview"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_generate_print_usecase.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_generate_print_usecase.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ec50b3a3cbad66c38332a42e7a1682401f3a569c18d03cd253207d9dc816016
description: Modify the alignment settings in the order report to center align the cell data under the Qty, Unit Price, amount, and Total columns, and verify the changes in the PDF preview.
products:
  - Consumer Goods
release: "264"
---
# Usecase: Modify an Order Report and Generate PDF Preview

Modify the alignment settings in the order report to center align the cell data under the Qty, Unit Price, amount, and Total columns, and verify the changes in the PDF preview.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42564e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42564e60 ">To create a generate preview</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42564e60 ">Customizer, Admin</td>

          </tr>
        </tbody>
      </table>

![Print preview](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_print_preview.png)

1. At the command prompt or on a Terminal window, change the directory to the folder in your workspace which contains the printlayoutv2 contract for the report that you want to modify.
    
    For example: `src/Order/PL/DirectCreditOrderPDF`.
2. Open the DirectCreditOrderPDF.printlayoutv2.xml file in Visual Studio Code and set the cell data alignment to center, as shown in this code sample:
    
    ```
    
          <tbody>
            <each name="itemsEach" value="{{Declarations::order.loPrintItems}}">
              <filters>
                <filter fieldName="quantity" value="0" operator="GT" compareMode="NUMBER" />
                <filter fieldName="movementDirection" value="In" operator="NE" />
              </filters>
              <orderCriteria>
                <orderCriterion fieldName="prdId" direction="ASC" compareMode="NUMBER" />
              </orderCriteria>
              <tr>
                <td>{{.prdId}}</td>
                <td>{{.text1}}</td>
                <td alignment="center">{{.quantityLogisticUnit; toggleId=DomPrdLogisticUnit; toggleField=shortText}}</td>
                <td alignment="center">{{.quantity}}</td>
                <td alignment="center">{{.basePriceReceipt; numberFormat=8.2}}</td>
                <td alignment="center">{{.grossValueReceipt; numberFormat=8.2}}</td>
                <td alignment="center">{{.valueReceipt; numberFormat=8.2}}</td>
                <td alignment="center">{{.taxClassification; toggleId=DomTaxClassification; toggleField=shortText}}</td>
              </tr>
              <correlation name="correlation1" value="{{Declarations::order.loSdoConditions}}" key="pKey" correlationKey="sdoItemPKey">
                <filters>
                  <filter fieldName="sdoItemPKey" value=" " operator="NE" />
                  <filter fieldName="cpIsPrintRelevant" value="1" operator="EQ" />
                </filters>
                <tr>
                  <td />
                  <td italics="true" colSpan="7">{{path=.text1}}    {{.conditionValue; numberFormat=8.2}}    {{.conditionResult; numberFormat=8.2}}</td>
                </tr>
              </correlation>
            </each>
            <tr>
              <td colSpan="3" alignment="center">{{Labels::TotalId; defaultLabel=Total}}</td>
              <td alignment="center">
                <sum table="OrderItemsTable" col="3" />
              </td>
              <td colSpan="2" />
              <td alignment="center">
                <sum table="OrderItemsTable" col="6" numberFormat="8.2" />
              </td>
              <td />
            </tr>
          </tbody>
    ```
3. Start the server. Run: `sf modeler workspace server start`.
4. Open the URL [http://localhost:3000/framework/index.html?desktop](http://localhost:3000/framework/index.html?desktop) in a Google Chrome browser to view the simulator app.
5. In the simulated app, go to **Order** | **Order Overview**, and open an order.
6. To open the menu, click ![Menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_menu_icon.png), and then click ![Header icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_header_icon.png).
7. Click **Preview**.
    
    The PDF preview of the Order Confirmation report appears.
    
    ![PDF](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_pdf.png)