---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1abaccdb1e357f580aa3f5e600c7a8a8faa8acdb6a6cdd24a0677fd57f2d0f11
title: Configure Additional Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_consent_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_consent_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95f5b82388662505964e1e97dfabb7e6bd36af3d76073cef407633aa538e2638
description: Add custom fields to consent records for business-specific data, such as product lines, division IDs, or delivery frequencies.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Configure Additional Attributes

Add custom fields to consent records for business-specific data, such as product lines, division IDs, or delivery frequencies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d8678e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8678e66 ">To configure additional attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8678e66 ">Manage Global Consent</td>

          </tr>
        </tbody>
      </table>

Additional Attributes extend consent records beyond the standard fields. Each attribute has a role that controls how it's used in consent processing. For example, a role can uniquely identify a record, define a rule, or carry an informational preference for a downstream system.

1. From the App Launcher, find and select **Privacy Center**, and then select the **Global Consent** tab.
2. Under **Configuration**, select **Attribute Management**.
3. In the **Additional Attributes** section, add attributes for each piece of business-specific data you want to track.
4. Select an **Attribute Type** that controls how the attribute is used in consent processing.
    
    - Select **Additional Partition ID** for an attribute that uniquely identifies a consent record, such as a business division.
    - Select **Additional Consent Parameters** for an attribute that defines a rule or segments records, such as a product line.
    - Select **Additional Consent Options** for an attribute that carries an informational preference for a downstream system, such as delivery frequency.
5. Save your changes.

#### See Also

- [Create a Global Consent Definition](https://help.salesforce.com/s/articleView?id=xcloud.global_consent_definitions.htm&type=5&language=en_US)