---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf74476087f37779b2d06ed92494c59c5569dad50595fb4df08b50eef7ce9819
title: What’s BEI Builder?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_bei_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_bei_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a6af7d45f73c5d389bb2ffef74966eff62471604cb88ee9f778e10ba94e6fe9
description: BEI Builder guides you through the process of creating building energy intensity records in Net Zero Cloud for your commercial buildings.
products:
  - Net Zero
release: "264"
---
# What’s BEI Builder?

BEI Builder guides you through the process of creating building energy intensity records in Net Zero Cloud for your commercial buildings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

BEI Builder creates commercial building records using the average energy consumption and shows a list of building energy intensity records created in your organization. We recommend using BEI Builder to create building energy intensity records in Net Zero Cloud. Using BEI Builder ensures that the energy use record data that’s used to create a building energy intensity record is valid. But if you see that all values in the building energy intensity record are zero, then probably no energy use records fall within the filter parameters set for the filter criteria.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note If you don't have at least one building size category defined, BEI Builder prompts you. For more information about creating a building size category record, see [Create a Building Size Category Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_building_size_category.htm&release=264.0.0&type=5 "Building size categories provide ranges for the total building floor sizes across your stationary assets. BEI Builder uses the total building floor area to group your buildings into similar size categories. Before you create a building energy intensity record or use BEI Builder, ensure that you create at least one building size category record.").

Energy use records that don’t have a total building floor area aren’t included in the averaging set of a building energy intensity record.

Energy use records are grouped using total building floor area. Buildings of similar sizes are used for the averaging calculations. For more information, see the [Net Zero Cloud Calculations](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_cloud_calculations.htm) documentation.

- **[Create a Building Energy Intensity Record Using BEI Builder](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_bei_using_bei_builder.htm&release=264.0.0&type=5)**  
    BEI Builder calculates an average of energy intensity values across most of the fuels within the energy use records according to the filter criteria, such as the reporting date range, building size category, building asset type, and general location of your buildings.