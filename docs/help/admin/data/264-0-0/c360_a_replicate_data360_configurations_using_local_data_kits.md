---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d018f18cbcad23f65bda77ac68e140f1609eea3882a419ed30df82eab8020f8
title: Replicate Data 360 Configurations Using Local Data Kits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_replicate_data360_configurations_using_local_data_kits.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_replicate_data360_configurations_using_local_data_kits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1c8e3693502a2e27b854f9b307aa600f1deb16446582ec223009424e9d0f037
description: Move Data 360 metadata and process definitions between data spaces within the same sandbox using the local data kit deployment method. Create a standard data kit in your default data space, and then use a change set to deploy it to other data spaces.
products:
  - Data 360
release: "264"
---
# Replicate Data 360 Configurations Using Local Data Kits

Move Data 360 metadata and process definitions between data spaces within the same sandbox using the local data kit deployment method. Create a standard data kit in your default data space, and then use a change set to deploy it to other data spaces.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d198754e69">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d198754e69 ">To deploy a standard data kit in the Data 360 sandbox:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d198754e69 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure:

- You’re logged in to a sandbox.
- You’re working in the default data space.

## Create a Data Kit in Sandbox

1. In your sandbox org, select **Data Cloud Setup**.
2. Under Developer Tools, click **Data Kits**.
3. On the **Data Kits** tab, click **New**.
4. Select **Standard Data Kit** type.
5. Enter the data kit name and developer name.
6. Verify that the **Source Dataspace** is set to your default data space.
7. On the **Related** tab, in the **Data Kit Components** section, click **Add**.
8. Select the metadata types to include, such as data model objects (DMOs), calculated insights, or segments.
    
    See [Data 360 Extensibility Readiness Matrix](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360a-api-isv-readiness-data.html).
9. Select the specific components and click **Add** to data kit.
10. Click **Save**.

## Deploy a Data Kit to Local Data Spaces

1. On the Data Kit Detail page, select the standard data kit.
2. Click **Local Data Kit Deploy**.
3. Select the target data space, org ID details, and select a connector type.
4. Click **Deploy**.
5. On the **Local Deployment History** tab, review the deployment log to verify the status of the deployment.