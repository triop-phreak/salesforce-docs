---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 246eacadbf0958e2114387ba860267e0cc833bc039d2c324338e327d37f2d7b8
title: Add an Asset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_add_an_asset.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_add_an_asset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 897495bb6c037c46776729df12476df88ced027c0b349aef11af3e7063ac9454
description: Upload an asset catalog file or use the Einstein Content Selection API to quickly add multiple assets at once. You can also add a single asset. For improved reliability, image size is limited to 2 MB when using the CSV catalog import option or the API. Images added through in the application are still limited to 1 MB.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Add an Asset

Upload an asset catalog file or use the Einstein Content Selection API to quickly add multiple assets at once. You can also add a single asset. For improved reliability, image size is limited to 2 MB when using the CSV catalog import option or the API. Images added through in the application are still limited to 1 MB.

1. Click **New Asset**.
2. Complete the standard fields and availability settings.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)
    
    Note AMPscript isn’t accepted in an asset’s destination URL, but you can add personalized parameters using [Parameter Manager](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_parameter_management.htm&language=en_US). The parameters set up in Parameter Manager are appended to your destination URL. If you can’t use Parameter Manager, see [Salesforce Stack Exchange](https://salesforce.stackexchange.com/questions/347478/how-can-you-add-ampscript-to-an-asset-url-in-einstein-content-selection) for options.
3. Complete the additional fields.
    
    The additional fields that appear when you create a single asset are the same additional fields included in the initial asset file.
4. If your org uses Einstein Content Tagging, deselect the automatically generated tags that you don’t want to apply.
5. Save the asset.