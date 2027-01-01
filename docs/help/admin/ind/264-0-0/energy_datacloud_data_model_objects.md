---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b9ccded6b706a3816000bf78c1b251a1a539e236fb060b95eafd87106180843
title: Energy and Utilities Cloud Data Model Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_datacloud_data_model_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_datacloud_data_model_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68b322bd81ec872255f9caee15da900c3d6632ab145c3ab6164abdd6fd15523a
description: Data model objects (DMOs) store different types of data in Data 360. Get access to standard model objects as part of the SSOT package that's automatically installed in your org with Energy and Utilities Cloud and Data 360. You can use some DMOs only if you use Energy and Utilities Cloud in your org.
products:
  - Energy and Utilities
release: "264"
---
# Energy and Utilities Cloud Data Model Objects

Data model objects (DMOs) store different types of data in Data 360. Get access to standard model objects as part of the SSOT package that's automatically installed in your org with Energy and Utilities Cloud and Data 360. You can use some DMOs only if you use Energy and Utilities Cloud in your org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note To see a list of all data model objects in the Customer 360 Data Model, see [Standard Data Model Objects (DMOs)](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_datamodelobjects.htm).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note To use Data Governance features, grant permissions to the listed objects according to [Assign Data Access](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&language=en_US). If you have more than one data space, you must grant access to objects in each data space. Object names in non default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.