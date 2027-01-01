---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1481359b9c6ec3c3b43b752fb968723eb888c085e3aa4f497117e90ee51bf414
title: Publish the Global Consent Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_consent_publish.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_consent_publish.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88e8b9861d872718ed45f98e296f3d7184c8f9fc49aa700f0f94f792bf4fecae
description: Publish a Global Consent Definition to activate it for use.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Publish the Global Consent Definition

Publish a Global Consent Definition to activate it for use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d17995e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17995e66 ">To publish the Global Consent Definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17995e66 ">Manage Global Consent</td>

          </tr>
        </tbody>
      </table>

Add the definition's key attributes before you publish.

1. From the App Launcher, find and select **Privacy Center**, and then select the **Global Consent** tab.
2. Under **Configuration**, select **Global Consent Definitions**.
3. Open the Global Consent Definition that you want to publish.
4. Confirm that you added all key attributes.
5. Click **Publish**.
    
    From the confirmation window, review the details, and then publish the definition.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)
    
    Note After you use a definition to create a consent record, you can unpublish it, but you can't delete it.

#### See Also

- [Configure Communication Consent Options](https://help.salesforce.com/s/articleView?id=xcloud.global_consent_comm_options.htm&type=5&language=en_US)