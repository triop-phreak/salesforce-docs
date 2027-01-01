---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a53129f4d8a672f30962471269063bcc0ae603fb4331394f115df2197120d9b
title: Create Data Streams from a Marketing Cloud Engagement Starter Bundle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_marketing_cloud_data_stream.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_marketing_cloud_data_stream.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbe93370c6909e56133515adf5d72b31111989aac96fc5d6e96a9fe5427d5ad8
description: To begin the flow of data from a Marketing Cloud Engagement source to Data 360, create data streams from starter bundles.
products:
  - Data 360
release: "264"
---
# Create Data Streams from a Marketing Cloud Engagement Starter Bundle

To begin the flow of data from a Marketing Cloud Engagement source to Data 360, create data streams from starter bundles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d116982e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116982e70 ">To create a data stream</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116982e70 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, on the Data Streams tab, click **New**.
2. Select the Marketing Cloud Engagement data source, and click **Next**.
3. From the Connections menu, select the Marketing Cloud Engagement connection you want to configure.
4. Select the data spaces to be mapped to the business units of the chosen connection.
5. Select a starter data bundle.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note You can configure only one starter bundle at a time. If the starter bundle has previously been ingested into Data 360, it’s unavailable and can’t be selected. If you don’t see the starter bundle that you want, make sure that your Data 360 admin has provisioned the bundle.
6. Review the list of data streams and the fields ingested for each.
7. To add a formula field to the data stream, click **New Formula Field**, add these fields and save your changes. Learn more about [formula fields in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_formula_expression_library.htm&language=en_US).
    
    1. **Field Label**: The field label acts as the display name for a data stream field.
    
    1. **Field API Name**: The field API name acts as the programmatic reference for a data stream field.
    
    1. **Formula Return Type**: The data type corresponding to the newly derived field. Options include: Text, Number, DataTime, Date, Email, Phone, URL, Percent, and Boolean.
    
    1. **Transformation Formula**: The calculation can include input from other fields in the same row or across rows.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note View, edit, or delete a formula field from its row menu, before or after you deploy the data stream. You can’t edit formula fields that are already included in the bundle, but you can add a formula field to an existing data stream. When you add a formula field before deploying the data stream, Data 360 calculates its values during the initial ingestion, including for historical records. If you add a formula field to an existing stream, Data 360 calculates its values during subsequent ingestions, and the new field remains null for records ingested before you add the field.
8. Click **Next**.
9. Review the list of data streams that Data 360 automatically creates, and then click **Deploy**.
10. Click one of the newly created data streams to review the field list.
11. Click **Review Mappings**.
12. Review how data lake objects (DLOs) are mapped to data model objects (DMOs).

Your Marketing Cloud Engagement data streams are created, and you’re ready to start using your data.

#### See Also

- [_Salesforce Help_: Formula Expression Library](https://help.salesforce.com/s/articleView?id=data.c360_a_formula_expression_library.htm&release=264.0.0&type=5 "When you create a Data 360 data stream, you can choose to generate more fields. These supplemental fields can be hard-coded or derived from other fields in the data stream.")
- [_Salesforce Help_: Data Stream Schedule in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_schedule.htm&release=264.0.0&type=5 "Data streams can operate on different refresh schedules. Learn more about how and when these data streams update.")