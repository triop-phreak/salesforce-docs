---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b1ee94904a738e32eabb11e5d177562576332e649439ec991fdea056c122c13
title: Remove or Delete a Key Qualifier
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_remove_and_delete_key_qualifier.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_remove_and_delete_key_qualifier.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47a37d84ab5cc8c83161128bad72caa5b4175bb1396317cbbf811dccb45a255c
description: To reduce clutter and avoid reaching your org's limit for key qualifiers, remove and delete unnecessary key qualifiers from the system. To delete a key qualifier, first remove it from all the data lake object (DLO) fields that it’s associated with and then delete it. You can also just remove a key qualifier from a DLO field but not delete it from the system. Removing a key qualifier from a DLO field can potentially affect the accuracy of calculated insights, segments, activations, and API queries.
products:
  - Data 360
release: "264"
---
# Remove or Delete a Key Qualifier

To reduce clutter and avoid reaching your org's limit for key qualifiers, remove and delete unnecessary key qualifiers from the system. To delete a key qualifier, first remove it from all the data lake object (DLO) fields that it’s associated with and then delete it. You can also just remove a key qualifier from a DLO field but not delete it from the system. Removing a key qualifier from a DLO field can potentially affect the accuracy of calculated insights, segments, activations, and API queries.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note To remove key qualifiers from a companion org, remove them from the home org and wait at least 10 minutes for the companion org to sync with the home org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d176466e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176466e53 ">To remove and delete key qualifiers:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176466e53 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>
          </tr>
        </tbody>
      </table>

1. Identify the DLO fields associated with a key qualifier.
    
    Before you remove or delete a key qualifier, remove it from its associated DLO fields. Identify all the DLO fields that share the key qualifier.
    
    1. In Data Cloud, go to the Data Lake Objects tab.
    2. Click the name of a DLO.
    3. Click the dropdown next to any DLO field and select **View Key Qualifiers**.
    4. In the Key Qualifier Details window, select the key qualifier that you want to delete (1) and note the DLO and DLO fields that are associated with it (2).
        
        ![The Key Qualifier Details window with a key qualifier selected and showing the DLO and DLO field name.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/FQK_KeyQualifierDetails.png)
2. Remove the key qualifier from the DLO fields.
    
    Before you can delete a key qualifier, remove it. You can also just remove it without deleting it.
    
    1. On the Data Lake Objects tab, click the DLO that contains the field that you want to remove the key qualifier from.
    2. Next to the DLO field that you want to remove the key qualifier from, click the dropdown, and select **Remove Key Qualifier**.
    3. After you confirm the removal, the key qualifier is no longer associated with the DLO field.
    
    If you’re only removing a key qualifier and not deleting it, you’re done.
3. Delete the key qualifier.
    
    1. On the Data Lake Objects tab, click a DLO.
    2. Click the dropdown next to any DLO field, and select **Add Key Qualifier**.
    3. In the Add Key Qualifier window, select the key qualifier that you want to delete, click the dropdown next to it, and select **Delete**.
        
        ![The Add Key Qualifier window highlighting the Delete option in a dropdown for a key qualifier.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/FQK_AddKeyQualifier.png)
    
    1. When prompted, confirm that you want to delete the key qualifier.

#### See Also

- [Configure a Key Qualifier Field](https://help.salesforce.com/s/articleView?id=data.c360_a_add_or_view_key_qualifier.htm&release=264.0.0&type=5 "After creating a data stream, add key qualifiers to your data lake object (DLO) fields to create fully qualified keys (FQK). Configure key qualifiers for all DLO fields that contain either a primary or foreign key. You can add up to 20 active key qualifiers. A key qualifier is active when it's used for a DLO field. Data 360 automatically adds and removes key qualifiers to and from data model object (DMO) fields. You can't edit these system fields.")
- _Salesforce Help_: Configure a Key Qualifier Field