---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fa727114f6dad4c32103d126d3360d166cc5d66f4fe196a24f94adbcdba61eb
title: Create an Unstructured Data Lake Object from a Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_unstructured_data_create_udlo_from_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_create_udlo_from_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fd9504953e6710164d935e4cf549e3c5bb066894732aca65e6dff421a59a3d4
description: After you have deployed your data kit in Data 360, you can create an unstructured data lake object (UDLO). All fields are automatically mapped.
products:
  - Data 360
release: "264"
---
# Create an Unstructured Data Lake Object from a Data Kit

After you have deployed your data kit in Data 360, you can create an unstructured data lake object (UDLO). All fields are automatically mapped.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127740e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127740e54 ">To create a UDLO from a data kit</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127740e54 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>
          </tr>
        </tbody>
      </table>

1. From App Launcher, select **Data Cloud**.
2. Click **Data Lake Objects** > **New**.
3. From the New Data Lake Object menu, select **Create from a Data Kit**, and click **Next**.
4. From your data kit, select one DLO, and click **Next**.
5. From the Select Connection dropdown list, select a connection. Data 360 auto-populates the source based on the connection that you select.
6. In the Directory field, point to a specific folder or an entire directory in your blob store. All folders and subfolders in a directory are included. Optionally, use wildcard characters to specify a file name pattern for multiple files.
7. To add more directories, click **More Files**. You can include up to 5 directories.
8. Click **Next**.
9. Add an Object Name and an Object API Name for the UDLO. See Data Lake Object Naming Standards.
10. From the Data Space dropdown list, select a data space in which to create the new unstructured data model object (UDMO) or a data space from which to select an existing UDMO.
11. Map the UDLO to a UDMO.
    - To create a new UDMO, click **New.**
    - To use an existing UDMO, click **Existing**, and select a UDMO from the list.
12. Optionally, leave the checkbox selected to create a search index configuration for the UDMO using system defaults that automatically selects text fields and a chunking strategy for each field.
    
    You can deselect the checkbox and create a search index configuration later if you choose not to do so now.
13. Click **Next**, or if you created a search index configuration, review the details, and save your work.