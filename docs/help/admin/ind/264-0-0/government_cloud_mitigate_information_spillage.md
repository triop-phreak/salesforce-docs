---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f765c1796cafa216e0c0e5f17e440bafdebef0d98e2480359041dbe72f76732
title: Mitigate Information Spillage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/government_cloud_mitigate_information_spillage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.government_cloud_mitigate_information_spillage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b212d3c31b572dc2c7b44225b3b2f1b085c48633bdc3b226b4e616af2ffdb9db
description: Protect the integrity of your Salesforce Government Cloud org’s data by mitigating any issues caused by information spillage.
products:
  - Government
  - Cross Cloud
release: "264"
---
# Mitigate Information Spillage

Protect the integrity of your Salesforce Government Cloud org’s data by mitigating any issues caused by information spillage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3210e56">User
              PermissionS Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User PermissionS Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3210e56 ">To empty the recycle bin</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3210e56 ">Modify All Data</td>

          </tr>
          <tr class="">
            <td data-label="User PermissionS Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3210e56 ">To generate, destroy, export, import, upload, and configure
              tenant secrets and customer-supplied key material</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3210e56 ">Manage Encryption Keys</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png)

Note Administrators and users with Modify All Data permissions can determine if access to certain fields should be restricted while the information spillage cleanup is underway.

A timely response to customer data information spillage is critical to reduce the impact of the spillage. Customers must first delete any data exposed by the spillage, and then take the steps to permanently delete that data from Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png)

Note Salesforce isn't able to assess, determine, or confirm the types of data that customers authorize for storage. Salesforce can’t provide direct data management support.

After an information spillage is identified, it’s your responsibility to delete all data related to the information spillage from your org.

1. Delete exposed data through the interface or API.
2. Open your recycle bin.
3. Select the items you want to permanently delete from the recycle bin. Click **delete**.
4. To permanently delete all items in the org recycle bin, click **empty org recycle bin**.
5. Request a physical delete of the data. [Create a support case](https://help.salesforce.com/s/articleView?id=005167035.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png)

Note Customers using Shield Platform Encryption to encrypt the relevant data can choose to perform a cryptographic erase by destroying their encryption key material, which renders the data inaccessible and unusable. Caution must be taken with this approach to minimize data loss.

#### See Also

- [_Using Data Loader_: Inserting, Updating, or Deleting Data with Data Loader](https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/inserting_updating_or_deleting_data.htm)
- [Delete Unwanted Data in an Organization](https://help.salesforce.com/s/articleView?id=000387294&type=1&mode=1&language=en_US)