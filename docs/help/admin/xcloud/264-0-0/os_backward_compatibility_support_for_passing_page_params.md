---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 265424d97ea31f300578beba848e64d5df3233e939157bf2800da69f82c8e1e2
title: Backward Compatibility Support for Passing Page Params (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_backward_compatibility_support_for_passing_page_params.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_backward_compatibility_support_for_passing_page_params.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b79c915393b3e088bd1a14a1283398b4eb6181899d21497e451201b2095de2c3
description: For the managed package runtime, if you pass a page parameter to a Lightning page you must use a namespace prefix, such as params.ns_contactId, where ns represents your namespace prefix. For backward compatibility on older Angular cards, both the page parameter with and without the namespace prefix are read, such as params.contactId and params.ns__contactId.
products:
  - Omnistudio
release: "264"
---
# Backward Compatibility Support for Passing Page Params (Managed Package)

For the managed package runtime, if you pass a page parameter to a Lightning page you must use a namespace prefix, such as params.ns\_contactId, where `ns` represents your namespace prefix. For backward compatibility on older Angular cards, both the page parameter with and without the namespace prefix are read, such as params.contactId and params.ns\_\_contactId.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73157e56">
            <p style="margin-bottom:0;">Required Versions</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d73157e56 ">
            <p style="margin-bottom:0;">Beginning with Vlocity Insurance and Health Summer '20.</p>
          </td>

        </tr>
      </tbody>
    </table>

**Example URL with Parameters with Namespace Prefixes**

```
https://MyDomainName.lightning.force.com/lightning/r/Account/1234567890aBcdefhgp/view?ns__contactId=0987654321kqaBPAAY&amp;ns__primaryContactId=0987654321kqaBPAAY
```