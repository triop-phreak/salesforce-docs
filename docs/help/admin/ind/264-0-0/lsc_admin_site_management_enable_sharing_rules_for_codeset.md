---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2de50744c69866145b2cb5ea8264fa6020a2ec3b823ae08cf733ba88275c90ad
title: Configure Sharing Rules for Healthcare Facility Code Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_site_management_enable_sharing_rules_for_codeset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_enable_sharing_rules_for_codeset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47140b9b2505b72da565a2140ea46b34c0aae07bf0fa736296a3ecda779b2e02
description: The search for a Healthcare facility uses information in the Codeset field that is defined on the Code Set Bundle object. Code Set Bundle is a generic object that you can also use to store information that isn't related to site management. To help the Site Management users view only the healthcare facilities in the codeset, configure the object sharing rules feature on the Code Set Bundle object.
products:
  - Life Sciences
release: "264"
---
# Configure Sharing Rules for Healthcare Facility Code Set

The search for a Healthcare facility uses information in the Codeset field that is defined on the Code Set Bundle object. Code Set Bundle is a generic object that you can also use to store information that isn't related to site management. To help the Site Management users view only the healthcare facilities in the codeset, configure the object sharing rules feature on the Code Set Bundle object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40365e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40365e55 ">To configure sharing rules for codeset:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40365e55 ">
              <p style="margin-bottom:0;">Manage Sharing</p>
            </td>
          </tr>
        </tbody>
      </table>

Before you configure sharing rules, make sure that the healthcare facility codeset has the code set type set to Healthcare Facility Type.

1. From Setup, in the Quick Find box, enter Sharing Settings and select it.
2. Under Sharing Rules, next to the Code Set Sharing Rules, click **New**.
3. Enter the label name and rule name.
4. Select **Based on Criteria** as the rule type.
5. Select **Code Set Type** as the field. Select **equals** as the operator, and enter Healthcare Facility Type as the value.
6. In Share with, select **Public Groups** from the dropdown list, and select the public group where you want to configure the sharing settings.
7. Select **Read/Write** as the access level.
8. Save your changes.

#### See Also

- [_Salesforce Help_: Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_about_sharing_rules.htm&language=en_US)