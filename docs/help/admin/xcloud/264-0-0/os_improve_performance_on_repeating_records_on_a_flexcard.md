---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5258142e43479999a3a7eefaaae92f40c9820af1b21a8841b22e530bd3088d96
title: Improve Performance of Repeated Records on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_improve_performance_on_repeating_records_on_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_improve_performance_on_repeating_records_on_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7972a71d59200afffed05d38b363b2a9eae55a0c7202bf29f1855f745bf0c037
description: For the managed package runtime, improve the performance on rerendered elements when a Flexcard with repeating records updates. Only rerender the affected card record in the Flexcard component by entering a unique Render Key that identifies it. The Flexcard LWC uses the key to find which element in the Document Object Model (DOM), the rendered HTML, to update.
products:
  - Omnistudio
release: "264"
---
# Improve Performance of Repeated Records on a Flexcard (Managed Package)

For the managed package runtime, improve the performance on rerendered elements when a Flexcard with repeating records updates. Only rerender the affected card record in the Flexcard component by entering a unique **Render Key** that identifies it. The Flexcard LWC uses the key to find which element in the Document Object Model (DOM), the rendered HTML, to update.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d167183e49">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d167183e49 ">
              <p style="margin-bottom:0;">Available beginning Summer '21.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Setup panel, click **Repeat Options**, and confirm that **Repeat Records** is enabled.
2. In the **Render Key** field, enter a data field with a unique value such as Id.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_example.png)

Example For example, suppose a Flexcard has a Data Mapper Extract data source that accepts an AccountId and returns a FirstName, LastName, and ContactId for each associated Contact. And suppose this Flexcard has a Block containing Field elements for the FirstName, LastName, and ContactId fields from each Contact. To improve the performance of updates to this Flexcard, set the Render Key to ContactId.