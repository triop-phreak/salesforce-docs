---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67d512e663608c7a7f28aa8487a1b4ad20bea642fb23e2cb557f3397f5cd6ee5
title: Configure Communication Consent Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_consent_comm_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_consent_comm_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24eda151a1fc49cd6668f1dba8fc52965ada6ceeaff70dc36540c2f7ad962cd1
description: Select which Global Consent Definitions appear on the Communication Consent layout, and select up to three attributes to identify each consent record.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Configure Communication Consent Options

Select which Global Consent Definitions appear on the Communication Consent layout, and select up to three attributes to identify each consent record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d19974e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19974e66 ">To configure communication consent options:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19974e66 ">Manage Global Consent</td>

          </tr>
        </tbody>
      </table>

The Communication Consent layout controls how communication consent records appear in the Global Consent component. This layout applies to communication-related consent, such as newsletters. Configuring its options controls which consent records appear on the layout and how they're identified. You can add only published definitions, and each definition links to only one layout.

1. From the App Launcher, find and select **Privacy Center**, and then select the **Global Consent** tab.
2. Under **Configuration**, select **Guided Consent Management Layouts**.
3. Open the **Communication Consent** layout.
4. In the **Included Consents** section, select the Global Consent Definitions to include on the layout.
5. For each definition, select up to three attributes to help identify each consent record.
6. Select how to label consent records on the layout.
7. Save your changes.

Configure the other Guided Consent Management Layout options and record configurations. To display these layouts to your users, add the Global Consent component to your data subject record pages in Lightning App Builder. Supported objects for data subject record pages are Individual, Account, Contact, Lead, and User.

#### See Also

- [Create and Configure Lightning Record or Home Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US)
- [Configure Communication Consent Records](https://help.salesforce.com/s/articleView?id=xcloud.global_consent_comm_records.htm&type=5&language=en_US)