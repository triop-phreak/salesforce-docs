---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db3972bb8210c26a608f8466b0981756dd124bd6ef8662981790075863f2dd9a
title: Award
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_award_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_award_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4290f96947fc348b95d9d706f33c275c1bce5545ae86ae12303a18da95beb869
description: Represents a person's or organization's professional awards.
products:
  - Health
release: "264"
---
# Award

Represents a person's or organization's professional awards.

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

Important The fields that capture status are mandatory. Mark the fields that are named isActive as “Yes” or “No” to indicate the status.

 
| **Canonical FIELD NAME** | **Equivalent PNM Data Model Field Name** |
| --- | --- |
| ProviderAward<Suffix>Identifier | Identifier |
| ProviderAward<Suffix>IsActive | IsActive |
| ProviderAward<Suffix>VerificationStatus | VerificationStatus |
| ProviderAward<Suffix>VerifiedDate | VerifiedDate |
| ProviderAward<Suffix>AwardDate | AwardDate |
| ProviderAward<Suffix>AwardedBy | AwardedBy |