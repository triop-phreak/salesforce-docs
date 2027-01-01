---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a70634209ecb76901c880e3cb0591e77ad9d3bbf05ceece608842bf8fed6e7f2
title: Create a Data Stream from a Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_install_package_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_install_package_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f448bca76f8b73907e5d715d0e8a12dc39c652228a1cab89bb62494a875ab44
description: When you create a data stream from a data kit in your target org, the data model objects are available automatically. When adding a data model to a data kit, a custom data model is added as is. If you’re adding a standard data model, only the custom mappings and custom fields are packaged.
products:
  - Data 360
release: "264"
---
# Create a Data Stream from a Data Kit

When you create a data stream from a data kit in your target org, the data model objects are available automatically. When adding a data model to a data kit, a custom data model is added as is. If you’re adding a standard data model, only the custom mappings and custom fields are packaged.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d34912e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34912e63 ">To create a data stream</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34912e63 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that the connection to the CRM org is created in the target org and that all objects referenced by the data stream are in the target org. If an object isn’t in the target org, you might see an error that the specified object can’t be found or get an insufficient privileges error.

1. In Data 360, go to the Data Streams tab.
2. Click **New**.
3. Select **Installed Data Kits & Packages** and click **Next**.
4. From the installed data kit, select the data stream definition that you want to use.
5. Select the connected source and click **Next**.
6. Select a Salesforce org and a data bundle.
7. Click **Next**.
8. Review and optionally edit your data fields, and then click **Next**.
    
    By default, all fields from a data kit are deployed. However, to prevent deployment errors, you can deselect fields that aren’t in the org or instance using the data kit. A data kit requires fields with mappings, formula fields, and their source fields to be deployed.
9. Click **Deploy**.
    
    File-based connector deployments automatically append an uneditable timestamp to the name of the data stream.