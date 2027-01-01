---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45f2a0e99e6d2b3cdb1a004bd9efd859a3e34d7614c86f2f81d27cc12b9b0053
title: Disable a Data Stream Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_disable_data_stream_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_disable_data_stream_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38667d1fbfef0604a78f05db59d247d838f0b46c5b65a88f7add3e394937ed59
description: If a field is no longer required in a data stream, you can disable it. Disabling a field removes it from the data stream, and no new data is ingested. You can’t assign the name of a disabled field to a new field.
products:
  - Data 360
release: "264"
---
# Disable a Data Stream Field

If a field is no longer required in a data stream, you can disable it. Disabling a field removes it from the data stream, and no new data is ingested. You can’t assign the name of a disabled field to a new field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d255408e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d255408e64 ">To disable a data stream field</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d255408e64 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before disabling a data stream, review [Considerations for Data Stream Field Disablement](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_field_deletion_settings.htm&release=264.0.0&type=5 "There are few restrictions to consider when planning to disable a data stream field.").

After you disable a field you can’t enable it again, but existing data remains in Data 360. However, you can enable a disabled field in Salesforce CRM connector data stream. See [Disable or Re-enable Salesforce CRM Connector Data Stream Fields](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_disable_or_reenable_data_stream_field.htm&release=264.0.0&type=5 "Disable fields in a Salesforce CRM connector data stream to stop new data ingestion, clear existing data for the fields, and remove it. If you need a field again later for a standard or custom data lake object (DLO), re-enable it. Give a new field a different name than any disabled field. To keep fields disabled after data kit deployments, disable them in each target org and package them as disabled in the data kit. A later deployment keeps those fields disabled only if the data kit packages them as disabled. A data kit that still includes the fields as enabled can turn them back on.").

1. Go to the Data Streams tab.
2. On the Fields tab on the record page, view the fields associated with the data stream.
3. In the Search field, enter the field name or scroll the page to locate it.
4. At the end of the row for the field, click the down arrow and select **Disable Field**.
5. Click **Disable**.
    
    The disabled field remains in the data lake object (DLO), and the data ingested before the field was disabled is still available in the DLO. You can't delete a DLO field.

- **[Considerations for Data Stream Field Disablement](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_field_deletion_settings.htm&release=264.0.0&type=5)**  
    There are few restrictions to consider when planning to disable a data stream field.

#### See Also

- [_Salesforce Help_: Delete Fields](https://help.salesforce.com/s/articleView?id=platform.deleting_fields.htm&type=5&language=en_US)