---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b667d7a1d634384dc719dc928a76cce41ec96b2ab87d72086b2eea66494bb93
title: Flexcards Versioning (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_flexcards_versioning.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_versioning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 347d2713770d1a0e19220fb164661d2dfc46f58bc442281c5766510fb032de81
description: For the managed package runtime, Flexcards supports versioning. You can create an identical copy of a Flexcard by creating a new version and keeping other versions with the same name, and author, but with a new version number. Create a new version when you want to make slight modifications to a Flexcard already published to Lighting or Community pages, and elsewhere.
products:
  - Omnistudio
release: "264"
---
# Flexcards Versioning (Managed Package)

For the managed package runtime, Flexcards supports versioning. You can create an identical copy of a Flexcard by creating a new version and keeping other versions with the same name, and author, but with a new version number. Create a new version when you want to make slight modifications to a Flexcard already published to Lighting or Community pages, and elsewhere.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The name, author, and version combination must be unique for each component in an org. Only one version of a component can be active at a time. When you create a new version of a Flexcard in the Flexcard Designer, the version number increases by 1 and the Status is inactive. See [Create a New Version of a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_new_version_of_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, create a new version of a Flexcard in the Flexcard Designer when you want to make slight modifications to a current. Creating a version of a Flexcard makes an exact copy with a version number equal to the latest version number plus one. For example, if you already have two versions, the new version number will be 3.").

![FlexCards versioning diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcards_versioning_diagram.png)

When you create a new version of a Flexcard in the Flexcard Designer, a new version is created dynamically. You can't choose the author or name of the new version. To create a new Flexcard based on a current Flexcard, and to update the Author and/or Name, you must clone your Flexcard. See [Clone a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_clone_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, create an identical copy of a Flexcard with the Clone feature in the Flexcard Designer. Cloning an existing Flexcard creates a new Flexcard with a new Name, or Author, or both. The Name and Author must be unique.").

The following table describes the fields involved in the versioning process:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d254104e77">
            <p style="margin-bottom:0;">Field</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d254104e83">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d254104e77 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Name</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d254104e83 ">
            <p style="margin-bottom:0;">Flexcards are requested by name.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d254104e77 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Author</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d254104e83 ">
            <p style="margin-bottom:0;">Specifies the user organization that created the Flexcard. Use author names
              that describe the team creating the content.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d254104e77 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Version</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d254104e83 ">
            <p style="margin-bottom:0;">An integer that increases by one with every new version.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d254104e77 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Active</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d254104e83 ">
            <p style="margin-bottom:0;">Indicates whether a record is active for run time use. One active record per
              name is allowed in an org. Activating a component deactivates all other
              versions of the component with the same name. Only active records are
              exported when a DataPack is created.</p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Create a New Version of a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_new_version_of_a_flexcard.htm&release=264.0.0&type=5)**  
    For the managed package runtime, create a new version of a Flexcard in the Flexcard Designer when you want to make slight modifications to a current. Creating a version of a Flexcard makes an exact copy with a version number equal to the latest version number plus one. For example, if you already have two versions, the new version number will be 3.