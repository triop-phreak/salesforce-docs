---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3eb165aa312627b804fa9a3ea5eb9c00986ff07c4e275ee31587aa333d1670b1
title: Modify Integration Procedures for Location-Based Pricing (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_modify_integration_procedures_for_location_based_pricing_58583.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_modify_integration_procedures_for_location_based_pricing_58583.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d6f056062faf19a3b17f4a8169aac622592581c9727b8bfeace779fa48876b8
description: To use location-based pricing, you must modify the AddQMQGToWC OmniStudio integration procedures.
products:
  - Communications
release: "264"
---
# Modify Integration Procedures for Location-Based Pricing (Managed Package)

To use location-based pricing, you must modify the `AddQMQGToWC` OmniStudio integration procedures.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

1. From the App Launcher, click **Omnistudio Integration Procedures**.
2. Edit the AddQMQGToWC/ContextMapping integration procedure.
    1. In Search, enter Add and click **AddQMQGToWC/ContextMapping**.
    2. Click the latest version of the integration procedure.
    3. Under Structure, click **ContextMapping**.
    4. Click **Add New Value**.
    5. In the Element Name field, enter vlocity\_cmt\_\_QuoteMember\_\_c .
    6. In the Value field, add JSON to map the quote to location fields. For example, to map the quote member fields to custom quote fields for the city (LBPCity\_\_c), add the following JSON:
        
        ```
        "elementValueMap": {
          "vlocity_cmt__QuoteMember__c": {
          "vlocity_cmt__City__c": "LBPCity__c",
          }
        }
        ```
    7. Select **Active**.
3. Activate ContextMapping in the AddQMQGToWC/CopyToEQ integration procedure.
    1. In Search, enter Add and click **AddQMQGToWC/CopyToEQ**.
    2. Click the latest version of the integration procedure.
    3. Under Structure, click **ContextMapping**.
    4. Select **Active**.
4. Repeat step 3 for the AddQMQGToWC/CopyToEQBatch integration procedure.