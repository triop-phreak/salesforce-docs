---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d152af939e98dcdfb8f828182a4d02886c0354baf18a156b610c6b8d57e53788
title: Make Changes to the Data Source Directly
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_make_changes_to_the_data_source_directly_649739.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_make_changes_to_the_data_source_directly_649739.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33b3cc292f3d67c3d7b4ed05282be791a3f40b173059cdec603fc18db5d1f995
description: If the data source for a component is an Omnistudio Data Mapper or an Integration Procedure, you can make changes to the Data Mapper or Integration Procedure directly to get the data you want flowing into your site.
products:
  - Insurance
release: "264"
---
# Make Changes to the Data Source Directly

If the data source for a component is an Omnistudio Data Mapper or an Integration Procedure, you can make changes to the Data Mapper or Integration Procedure directly to get the data you want flowing into your site.

1. If you need to, find the name of the data source in the FlexCard Data Source section (on the **Setup** tab in the right pane).
2. Open the Data Mapper or Integration Procedure.
3. Make your changes and save them.
4. If you changed the output of the Data Source, make any corresponding changes in the FlexCard conditions, fields, or actions.
    
    For example, the **Price** field in a card named Open Claims expects a `TotalPaid` field. You change the Data Mapper used as the data source for this card to output `TotalAmount`. So you need to change the **Price** field to expect `TotalAmount`, so that the price appears.
5. (Optional) If you want to see the new data reflected in the Designer and preview of the FlexCard, go to the **Setup** tab on the FlexCard and click **Save & Fetch**.