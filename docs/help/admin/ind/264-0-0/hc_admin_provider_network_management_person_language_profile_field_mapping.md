---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a9b0d1a3570016764278ce1bb1598b74497aa5a7fa607dd926c0caac4139161
title: Person Language_<Suffix>
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_person_language_profile_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_person_language_profile_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cda96b33de39acce5673aa1e8309d329032659ec2aae4e3aa23938b588d24152
description: Represents the use and preference information about a person’s language.
products:
  - Health
release: "264"
---
# Person Language\_<Suffix>

Represents the use and preference information about a person’s language.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions with Health Cloud
            </p>
          </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important The fields that capture status are mandatory. Mark the fields that are named isActive as **Yes** or **No** to indicate the status.

 
| **Canonical FIELD NAME** | **Equivalent PNM Data Model Field Name** |
| --- | --- |
| ProviderLanguages<NumberSuffix>Language | Language |
| ProviderLanguages<NumberSuffix>Rank | Rank |
| ProviderLanguages<NumberSuffix>SpeakingProficiencyLevel | SpeakingProficiencyLevel |
| ProviderLanguages<NumberSuffix>WritingProficiencyLevel | WritingProficiencyLevel |