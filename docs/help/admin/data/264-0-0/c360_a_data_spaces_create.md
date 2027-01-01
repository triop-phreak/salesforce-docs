---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d10c836ee9a4f17a9ce7c915fa8b4783e3a5a1a6aeefb3691fd6ff07e635cc93
title: Create a Data Space
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_spaces_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 497693d3bf1c6f3a08691bac853ab9947c4615f813dfc28d65ce2b1d8bed346d
description: Every Data Cloud org is created with a default data space. Until you create other data spaces, all Data Cloud objects are mapped to the default data space. To segregate your brand, region, or department data and services, create more data spaces.
products:
  - Data 360
release: "264"
---
# Create a Data Space

Every Data Cloud org is created with a default data space. Until you create other data spaces, all Data Cloud objects are mapped to the default data space. To segregate your brand, region, or department data and services, create more data spaces.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with add-on license: <strong>Data Spaces</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d149118e70">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149118e70 ">To access Data Cloud Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149118e70 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note The standard Data Cloud and Customer Data Platform licenses are limited to just one data space. To create additional data spaces, you must purchase an add-on license. For more information, see [Data Cloud Standard Editions and Licenses](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5&language=en_US).

1. Go to **Data Cloud Setup**.
2. Under Feature Management, click **Data Spaces**.
3. Click **New**, and give the data space a unique name that identifies its brand, region, or department.
4. Enter a unique data space prefix, starting with a letter and including up to three alphanumeric characters.
    
    After you save the data space, you can’t change its prefix because it becomes part of the API name used to differentiate objects that exist in multiple data spaces.
    
    For example, the Individual DMO is in two data spaces: data space 1 with prefix DS1, and data space 2 with prefix DS2. When the Individual DMO is mapped to the data spaces, the object API names are DS1\_Individual\_dlm and DS2\_Individual\_dlm.
5. Add an optional description about the purpose of the data space.
6. Click **Save**.