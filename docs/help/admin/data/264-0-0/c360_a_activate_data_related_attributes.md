---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5a2e32199fea3f4f189f702bdc0ae64d014307ab552399b1a79f52081ce7a0a
title: Add Related Attributes to an Activation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_activate_data_related_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_activate_data_related_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0dd7cc765fc57b5359c519846a2fb5f86bab409a37d6071d1a866b64c05968e9
description: Send more personalized communications by applying related attributes and filters. You can send related attributes to Marketing Cloud Engagement, Data Cloud, and cloud file storage platforms such as Amazon S3, SFTP, Microsoft Azure Blob Storage, and Google Cloud Storage (GCS).
products:
  - Data 360
release: "264"
---
# Add Related Attributes to an Activation

Send more personalized communications by applying related attributes and filters. You can send related attributes to Marketing Cloud Engagement, Data Cloud, and cloud file storage platforms such as Amazon S3, SFTP, Microsoft Azure Blob Storage, and Google Cloud Storage (GCS).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d115629e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115629e69 ">Add attributes to an activation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115629e69 ">
              <p>One of these permission sets: </p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, click **Segments**, and select a segment.
2. Under Activations, click **New**.
3. Select the activation target, and click **Continue**.
4. Select the contact point, and click **Next**.
5. Click **Add Attributes**.
6. Drag attributes from the **Attributes** or **Shortcuts** tabs.
    
    Shortcuts and standard attributes from the same DMO are grouped in the same container. Shortcuts that you create in the segment builder are available in activation.
    
    If a shortcut uses a path that conflicts with the active DMO path on the canvas, that shortcut is disabled until you remove the conflicting path-driving attribute or shortcut.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note For engagement data, activation supports a 90-day lookback window. If related attributes are selected for an activation with a rapid segment publish, the lookback window is seven days. Activation considers engagement data within this window, and any records outside of this window aren't considered when selecting your output values.
7. Click **Save**.
8. To apply criteria to attribute values, go to a selected DMO, and click **Add Filters**.
    
    Adding filters is optional but recommended to personalize a message with only relevant values. Filters are applied at the DMO level and impact all the attributes within the DMO.
    
    When you add filters, drag attributes from the **Attributes** tab or the **Shortcuts** tab. For each DMO, the first path you select becomes the active path for filtering. If a shortcut uses a path that conflicts with the active DMO path on the canvas, that shortcut is disabled until you remove the conflicting path-driving attribute or shortcut.
    
    When you drag a shortcut into a filter, the operator and value are blank by default. Enter the operator and value before you save.
    
    1. From the attribute library, drag the attributes to the canvas to use as filters and define the filter criteria.
    2. Click **Done**.
    3. Within the DMO, use nested operators by adding AND or OR operators to create more complex filters. Nest up to three levels of attributes.
        
        ![Policy DMO with attributes that have an AND/OR operator](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/cdp_activation_nested_operators.png)
    4. Click **Done**, and then click **Save**.
9. For the selected DMOs, set limits and sort your data.
    1. For Max # of Attribute Values, select the number of relevant values to use for your marketing campaign.
    2. For Sort By, select how to sort the data.
    3. Click **Continue**.
10. Name your activation, and click **Done**.

- **[Considerations for Selecting Related Attributes in Data 360 Activations](https://help.salesforce.com/s/articleView?id=data.c360_a_considerations_for_related_attributes.htm&release=264.0.0&type=5)**  
    Related attributes are data fields that belong to data model objects (DMO) connected to your primary or activation DMO. These attributes help you access information from other objects that are linked through a defined relationship path. There’s a direct relationship with the DMO, related attributes, and the filters you can apply.

#### See Also

- [_Salesforce Help_: Segment Your Data with Attributes](https://help.salesforce.com/s/articleView?id=data.c360_a_segmentation_interface.htm&release=264.0.0&type=5 "After you create a segment, narrow your data based on related or direct attributes on the segment canvas interface. Narrow down a subset of the population from a filtered audience to see who’s included and excluded. Segment exclusion is optional.")