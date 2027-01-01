---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3c8f19bf315f4eaf1009533a5e8bc27ee08ede1cee7e05e8d4cdbb5ccb739da
title: Localize Display Card Labels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/localize_display_cards1.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.localize_display_cards1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 442023ef67601c0645cdafbebbea51c4622bedbd9acf29c94992ce01a6206354
description: To update language for the mobile app labels to German, change the language setting in the Consumer Goods Cloud offline mobile app and add the DE locale file in the VS code modeler.
products:
  - Consumer Goods
release: "264"
---
# Localize Display Card Labels

To update language for the mobile app labels to German, change the language setting in the Consumer Goods Cloud offline mobile app and add the DE locale file in the VS code modeler.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56040e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56040e63 ">To localize display card labels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56040e63 ">CG Cloud Developer AND Admin</td>

          </tr>
        </tbody>
      </table>

1. In the Consumer Goods Cloud offline mobile app, click **Settings**.
2. Click **Locale Settings**.
3. Select **German** as the language.
4. In $workspace/src/locale, add the DE locale file.
    
    ![Localize Display Card Label](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/localizde_image2.png)
5. To refresh the locale files, in the VS code terminal, run the `sf modeler workspace refreshLocale` command.
6. Add these translated strings or labels to the DE locale file.
    
    ```
    «Label id="MyNoCardNoDataMainText" text="No data available, " 
    translationStatus="1"/›
    Label id="MyNoCardNoDataSubText" text="relax and enjoy the sun!" translationStatus="1"/›
    <Label- id="ShowAllDisplaysLink" text="Zeige alle Displays" translationStatus="7"/>
    «Label id="DisplayCardTitle" text="Displays" translationStatus="1"/>
    ```
    
    ![Localize Display Card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/image_3.png)
7. Save your changes.
8. To rebuild the contracts, run the `sf modeler workspace build` command.
9. To view the updated labels in German, refresh the simulator app.
    
    ![Localize Display Card Label](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/localize_image4.png)
10. To customize the date and number in the German format, add this code to the localization section of the de.locale file.
    
    `<Localizations>    <DateFormats>        <Date value="DD/MM/YYYY"/>        <ShortDate value="MMM ddd"/>        <DateTime value="DD/MM/YYYY HH:mm"/>        <Time value="HH:mm"/>    </DateFormats>    <NumberFormats>        <DecimalSeparator value="."/>        <ThousandSeparator value=","/>    </NumberFormats> </Localizations>`