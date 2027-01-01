---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f6c68e25db8aeec55cabb5b6ac87ce89aa98a67f1fa3283f56966ab9fb762df
title: Create a Salesforce CRM Starter Bundle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_crm_starter_bundle.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_crm_starter_bundle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c8e5c645a1b637661317889a9553146c2007041f77aaa40352efdce6632123b
description: Create a data stream using a starter bundle to begin the flow of data from a Salesforce CRM source into Data 360.
products:
  - Data 360
release: "264"
---
# Create a Salesforce CRM Starter Bundle

Create a data stream using a starter bundle to begin the flow of data from a Salesforce CRM source into Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d250066e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d250066e64 ">To create a data stream</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d250066e64 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note The data source objects: Phone, URL, Email, and Percent are not supported when creating a data stream using a starter bundle.

You can configure only one starter bundle at a time. If you don’t see the starter bundle you’re looking for, make sure that your Salesforce admin has provided permissions for the Salesforce objects.

1. Go to the Data Streams tab and click **New**.
2. Select the Salesforce CRM data source and click **Next**.
3. Select the Salesforce org where your data resides.
    
    If you have only one org connected to Data 360, it’s selected by default.
4. On the Data Bundles tab, choose a starter bundle.
5. Review the list of Salesforce objects and their fields to be ingested.
6. Deselect any fields not needed in your data stream.
7. Click **Next**.
8. Review the list of objects and their fields, and click **Next**.
9. Review the list of data streams and click **Deploy**.
10. Click one of the data streams to review the field list.
11. To see how data lake objects (DLOs) are mapped to data model objects (DMOs), click **Review Mappings**.

You’re ready to start using your bundle data.