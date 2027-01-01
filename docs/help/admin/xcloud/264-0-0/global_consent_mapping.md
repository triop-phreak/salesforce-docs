---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd836bbe4cd89c444a357134bbfe65c6f3eaa78ec8fc7c704c6cb27f52426179
title: Map External Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_consent_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_consent_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fed13a22121eb3e4661a74a1c8e0be270b1af9b42f5274cc2527f63408c70c9
description: Map profile and contact point attributes to their source objects so Global Consent Manager can capture point-in-time snapshots of related data.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Map External Attributes

Map profile and contact point attributes to their source objects so Global Consent Manager can capture point-in-time snapshots of related data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d17846e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17846e66 ">To map external attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17846e66 ">Manage Global Consent</td>

          </tr>
        </tbody>
      </table>

Some attributes reference data from objects outside Global Consent, such as data subject and contact point information. Mapping tells Global Consent Manager where that data comes from, so it can capture a snapshot each time you create or update a consent record. Attributes that come from Global Consent Manager don't need mapping. Attributes that reference external data are paired as an ID and a value, such as Brand ID and Brand Value. Map both attributes in a pair together.

Reference data can change over time. If a referenced record is later updated, a snapshot keeps the consent record accurate by preserving the value from when consent was captured. In each pair, the ID attribute identifies the referenced record, and the value attribute stores that snapshot.

1. From the App Launcher, find and select **Privacy Center**, and then select the **Global Consent** tab.
2. Under **Configuration**, select **Global Consent Definitions**.
3. Open the Global Consent Definition that you want to configure.
4. In the **Attributes** section, click **Add Attribute**.
5. From the Configure Attribute window, select the consent attribute you want to map, and then click **Next**.
6. Select the data source, object, and field, clicking **Next** after each selection.
7. Click **Done** to confirm the mapping.

#### See Also

- [Publish the Global Consent Definition](https://help.salesforce.com/s/articleView?id=xcloud.global_consent_publish.htm&type=5&language=en_US)