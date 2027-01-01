---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86a66ab1b429e649f5ac5ceff8a7466603a74adb78a6a5c4fb359c6f8d8c5684
title: Change Colors Using a New Promotion Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_howto_configtradecal_configcolorpromoattr.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_howto_configtradecal_configcolorpromoattr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c4ff34a4ac8c5ba55814c815398a5f2ea60744d1de018a244a4dc5b76a87a03
description: Add a promotion field as an extra filter in the Trade Calendar Promotion Color filter. You can add up to three filters and show or hide them per sales org.
products:
  - Consumer Goods
release: "264"
---
# Change Colors Using a New Promotion Field

Add a promotion field as an extra filter in the Trade Calendar Promotion Color filter. You can add up to three filters and show or hide them per sales org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud Trade Promotion Management enabled</td></tr></tbody></table>

Add a filter to the Promotion Color filter in Trade Calendar by adding a field to the promotion object and then using the new field as an additional filter to color promotions.

You can add up to three additional filters to the Promotion Color filter. You can also show or hide new filters at the sales org level.

- **[Add a Field to Promotion](https://help.salesforce.com/s/articleView?id=ind.tpm_howto_configtradecal_addattrtopromo.htm&release=264.0.0&type=5)**  
    Before you add a filter to the Promotion Color filter of Trade Calender, add a field to the Promotion object.
- **[Add Promotion Color Filters](https://help.salesforce.com/s/articleView?id=ind.tpm_howto_configtradecal_extendpromocolors.htm&release=264.0.0&type=5)**  
    Add the new promotion field as a Promotion Color filter in Trade Calendar. You can add a filter for every sales org.
- **[Define Colors for Picklist Value Sets](https://help.salesforce.com/s/articleView?id=ind.tpm_howto_configtradecal_definecolors_promoattr.htm&release=264.0.0&type=5)**  
    Before assigning colors to a picklist value, add colors to the picklist value set.
- **[Assign Colors for the New Field Values](https://help.salesforce.com/s/articleView?id=ind.tpm_howto_configtradecal_assigncolors.htm&release=264.0.0&type=5)**  
    After you add a field and its values, and define the color for picklist value sets, assign colors to each value of the field.