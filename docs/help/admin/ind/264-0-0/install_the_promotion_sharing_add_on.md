---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb8eac93c3b2b5787b5b465166beda7e087e63dee455809f6b314e65da8ccbd9
title: Install the Promotion Sharing Add-On
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/install_the_promotion_sharing_add_on.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.install_the_promotion_sharing_add_on.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41041cf686eaa75236394e7b9d8eea1f9c1ed2bc8a9f5ec9e544ce151d938f43
description: The system activates the promotion sharing feature automatically after the promotion sharing metadata is successfully deployed in the org.
products:
  - Consumer Goods
release: "264"
---
# Install the Promotion Sharing Add-On

The system activates the promotion sharing feature automatically after the promotion sharing metadata is successfully deployed in the org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

**Prerequisites**

Before using the promotion sharing feature, ensure that these mandatory configurations are in place before deploying the metadata:

- The Promotion object is set to Private via Sharing Setting.
- The APEX sharing reason for promotion sharing (default reason for promotion sharing: Anchor) must be in place.
- Replace the $$namespace$$ in all the classes and triggers with cgcloud.