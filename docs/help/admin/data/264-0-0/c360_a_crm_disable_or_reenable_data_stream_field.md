---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a41b6cd9745af5e6b9f5446c0f0994d3b52a2ef50c624b166dfbd6670456fe18
title: Disable or Re-enable Salesforce CRM Connector Data Stream Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crm_disable_or_reenable_data_stream_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crm_disable_or_reenable_data_stream_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78e501a155b0049f690e8bca108396a06d44aaee5fc8575bd2f26aa63668d778
description: Disable fields in a Salesforce CRM connector data stream to stop new data ingestion, clear existing data for the fields, and remove it. If you need a field again later for a standard or custom data lake object (DLO), re-enable it. Give a new field a different name than any disabled field. To keep fields disabled after data kit deployments, disable them in each target org and package them as disabled in the data kit. A later deployment keeps those fields disabled only if the data kit packages them as disabled. A data kit that still includes the fields as enabled can turn them back on.
products:
  - Data 360
release: "264"
---
# Disable or Re-enable Salesforce CRM Connector Data Stream Fields

Disable fields in a Salesforce CRM connector data stream to stop new data ingestion, clear existing data for the fields, and remove it. If you need a field again later for a standard or custom data lake object (DLO), re-enable it. Give a new field a different name than any disabled field. To keep fields disabled after data kit deployments, disable them in each target org and package them as disabled in the data kit. A later deployment keeps those fields disabled only if the data kit packages them as disabled. A data kit that still includes the fields as enabled can turn them back on.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d45757e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45757e71 ">To disable or re-enable Salesforce CRM connector data stream fields</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45757e71 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;"><span>Data 360</span> Architect permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help_: Create a Salesforce CRM Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_create_crm_data_stream.htm&release=264.0.0&type=5 "Create a data stream to begin the flow of data from a Salesforce CRM data source to Data 360 for processing and unification.")
- [_Salesforce Developers_: updateDataStream](https://developer.salesforce.com/docs/data/connectapi/references/spec?meta=updateDataStream)

## Disable a Single Salesforce CRM Connector Data Stream Field

If you no longer need a field in a Salesforce CRM connector data stream, disable it.

To disable a single field, follow the instructions in [Disable a Data Stream Field](https://help.salesforce.com/s/articleView?id=data.c360_a_disable_data_stream_fields.htm&release=264.0.0&type=5 "If a field is no longer required in a data stream, you can disable it. Disabling a field removes it from the data stream, and no new data is ingested. You can’t assign the name of a disabled field to a new field.").

## Review and Disable Multiple Salesforce CRM Connector Data Stream Fields

If Data 360 can't extract data stream fields from the source because of permission changes, field deletions, or other issues, the data stream stops working. To fix the data stream, review its fields, identify the fields with errors, and disable them in bulk. Alternatively, enable the required permissions. You can’t disable source fields used in formulas. To disable such fields, first remove the related formula from the data stream, and then disable the fields. To remove the formula, in Data 360, go to the Data streams tab, find the formula field and click Edit.

1. In Data 360, go to the **Data Streams** tab.
2. Click **Review Fields**.
3. Under **Fields to Disable**, select the fields to disable.
4. Review which segments, activations, and other features depend on them to prevent disruptions. See Example.
5. Click **Disable Selected**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example Check whether the data model objects (DMOs) or calculated insights use the fields that you want to disable.

**DMO FIeld Mapping**

- In Data 360, go to the **Data Model** tab.
- Enter a potentially affected DMO.
- Check whether the DMO maps any of the fields.

**Calculated Insights**

- In Data 360, go to the **Data Model** tab.
- Check whether any calculated insights references fields you want to disable.

## Re-enable a Salesforce CRM Connector Data Stream Field

If a data stream field becomes relevant again, re-enable it by adding a source field to the data stream.

1. In Data 360, go to the **Data Streams** tab.
2. Select the data stream for which you want to re-enable the field.
3. On the **Fields** tab, click **Add Source Field** on the top right.
4. Select your disabled field to re-enable it.

You re-enabled the disabled field, and its data is now ingested again to the original DLO field that it was paired with.

Alternatively, you can re-enable a disabled field by re-deploying a data stream, including the disabled field, see [Create a Salesforce CRM Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_create_crm_data_stream.htm&release=264.0.0&type=5 "Create a data stream to begin the flow of data from a Salesforce CRM data source to Data 360 for processing and unification."). You can also use the [UpdateDataStream](https://developer.salesforce.com/docs/data/connectapi/references/spec?meta=updateDataStream) endpoint of the Data 360 Connect REST API.