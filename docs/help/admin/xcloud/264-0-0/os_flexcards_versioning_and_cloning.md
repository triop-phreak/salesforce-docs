---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ae513bf276330148ed5e6c957ec5b35064fc8da2bb9fbb90d3b97cf85a5ee2d
title: Flexcards Versioning and Cloning (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_flexcards_versioning_and_cloning.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_versioning_and_cloning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12669c99aa1bc76a6222cd82b5bfc5f6d8cfe51c0c07be5368cac76430a58458
description: For the managed package runtime, Flexcards supports versioning and cloning. You can create an identical copy of a Flexcard based on how you want to use the new version.
products:
  - Omnistudio
release: "264"
---
# Flexcards Versioning and Cloning (Managed Package)

For the managed package runtime, Flexcards supports versioning and cloning. You can create an identical copy of a Flexcard based on how you want to use the new version.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249165e45">
            <p style="margin-bottom:0;">Purpose</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249165e51">
            <p style="margin-bottom:0;">Version or Clone?</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d249165e45 ">
            <p style="margin-bottom:0;">To update a Flexcard already published on Lighting or Community pages, and elsewhere.</p>
          </td>

          <td data-label="Version or Clone?" class="slds-cell-wrap" style="vertical-align:top;" headers="d249165e51 ">
            <p style="margin-bottom:0;">Version</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d249165e45 ">
            <p style="margin-bottom:0;">To make slight modifications to an existing Flexcard to test behavior and layout.</p>
          </td>

          <td data-label="Version or Clone?" class="slds-cell-wrap" style="vertical-align:top;" headers="d249165e51 ">
            <p style="margin-bottom:0;">Version</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d249165e45 ">
            <p style="margin-bottom:0;">To create a new Flexcard but copy over layout, settings, or both.</p>
          </td>

          <td data-label="Version or Clone?" class="slds-cell-wrap" style="vertical-align:top;" headers="d249165e51 ">
            <p style="margin-bottom:0;">Clone</p>
          </td>

        </tr>
      </tbody>
    </table>

![FlexCards versioning and cloning diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcards_versioning_workflow.png)

- **[Flexcards Versioning (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_versioning.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Flexcards supports versioning. You can create an identical copy of a Flexcard by creating a new version and keeping other versions with the same name, and author, but with a new version number. Create a new version when you want to make slight modifications to a Flexcard already published to Lighting or Community pages, and elsewhere.
- **[Flexcards Cloning (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_cloning.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Flexcards supports cloning. You can create a new Flexcard by cloning a current one to update the Author and/or Name, and copy over layout and/or settings.
- **[Flexcard Naming Conventions (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcard_naming_conventions.htm&release=264.0.0&type=5)**  
    For the managed package runtime, follow requirements when naming Flexcards and Flexcard elements to prevent errors when working with the Flexcard Designer and importing Flexcards as datapacks. For example, you may run into issues when importing a Flexcard with the same name as one that already exists in your org.