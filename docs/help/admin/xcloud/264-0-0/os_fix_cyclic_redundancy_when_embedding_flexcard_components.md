---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fae4a7647ff7c0cb9a70762c39e3da35aaf71c39212004e5fc33476f8d7c8f11
title: Fix Cyclic Redundancy When Embedding Flexcard Components (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_fix_cyclic_redundancy_when_embedding_flexcard_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_fix_cyclic_redundancy_when_embedding_flexcard_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02f6a080e3feccb5f2d403ab5010b0a5eb1e16005793778b755ec9f4f61ab0d1
description: For the managed package runtime, when you embed components, such as flyouts, Custom LWCs, and child Flexcards, check that components are not called multiple times. If you add components that call themselves or call other components embedded inside components, you may create cyclic redundancy causing events to continuously fire in your browser, exceeding your maximum call size stack.
products:
  - Omnistudio
release: "264"
---
# Fix Cyclic Redundancy When Embedding Flexcard Components (Managed Package)

For the managed package runtime, when you embed components, such as flyouts, Custom LWCs, and child Flexcards, check that components are not called multiple times. If you add components that call themselves or call other components embedded inside components, you may create cyclic redundancy causing events to continuously fire in your browser, exceeding your maximum call size stack.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

example

Example

Your Flexcard has a child Flexcard that calls an Omniscript that also calls the same parent Flexcard from a flyout.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d305302e58">
              <p style="margin-bottom:0;">Solution</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d305302e58 ">
              <p style="margin-bottom:0;">Confirm what components are called inside an embedded component before adding it to a Flexcard. Update the components that might cause cyclic redundancy.</p>
            </td>

          </tr>
        </tbody>
      </table>