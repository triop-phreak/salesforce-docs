---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99c3ab3400fecf0ed61c3c8aa442e9d65f08387b96bda7baf52f28d37556662e
title: Manufacturing Cloud Data Model Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_data_model_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_data_model_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd726242f395d5d07310cc28d1803be9b0896802c004814a5ec3dd9c96003ef5
description: Data model objects (DMOs) store different types of data in Data 360. Get access to standard model objects as part of the SSOT package that’s automatically installed in your org with Manufacturing Cloud and Data 360. You can use some DMOs only if you use Manufacturing Cloud in your org, while you can use others to model customer, asset, sales, and service information for manufacturing companies.
products:
  - Manufacturing
release: "264"
---
# Manufacturing Cloud Data Model Objects

Data model objects (DMOs) store different types of data in Data 360. Get access to standard model objects as part of the SSOT package that’s automatically installed in your org with Manufacturing Cloud and Data 360. You can use some DMOs only if you use Manufacturing Cloud in your org, while you can use others to model customer, asset, sales, and service information for manufacturing companies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

After you import your asset and customer data into Data 360, map the data to the required DMOs before using the data for segmentation, activation, analytics, or any other operation. To get started with data mapping, add a connected data source to Data 360. After you connect a source, Data 360 accesses the source so that you can create mapping sets between objects and fields within it and the Customer 360 Data Model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note To see a list of all data model objects in the Customer 360 Data Model, see [Standard Data Model Objects (DMOs)](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_DataModelObjects.htm).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note To use Data Governance features, grant permissions to the listed objects according to [Assign Data Access](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&type=5&language=en_US). If you have more than one data space, you must grant access to objects in each data space. Object names in non default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.