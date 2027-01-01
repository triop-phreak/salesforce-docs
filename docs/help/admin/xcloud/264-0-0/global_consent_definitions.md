---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e427ffe39b72a2bfb845c184700419cc45599eb52abc4eed5422f61e943e3bd
title: Create a Global Consent Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_consent_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_consent_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa4a79af0dab78c801938d89d82baf5cfe4a62f89abd950f7363ff4620f2184b
description: Build a reusable template that groups consent attributes.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Create a Global Consent Definition

Build a reusable template that groups consent attributes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d6449e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6449e66 ">To create a Global Consent Definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6449e66 ">Manage Global Consent</td>

          </tr>
        </tbody>
      </table>

Set up your Consent Status, Consent Purpose, and any Additional Attributes first. A definition groups these attributes, so set up the attributes before you build the definition.

Some attributes are required, such as Consent Status and Consent Purpose. Global Consent Manager automatically includes them in every definition. Before you publish a definition, map at least one Data Subject or Contact Point attribute. For paired attributes, such as Brand ID and Brand Value, map both the ID and the value.

1. From the App Launcher, find and select **Privacy Center**, and then select the **Global Consent** tab.
2. Under **Configuration**, select **Global Consent Definitions**.
3. Click **New Global Consent Definition**.
4. Enter a name and optional description for the definition, and then click **Next**.
5. Add the attributes for this definition.
    
    Global Consent Manager automatically includes Consent Status and Consent Purpose. When you add an attribute, turn on the segment setting to include it in the definition's structure. Segment attributes determine how Global Consent Manager groups and indexes consent records.

#### See Also

- [Map External Attributes](https://help.salesforce.com/s/articleView?id=xcloud.global_consent_mapping.htm&type=5&language=en_US)