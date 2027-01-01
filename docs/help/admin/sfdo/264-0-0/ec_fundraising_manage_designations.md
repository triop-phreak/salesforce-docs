---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21610adb204bca74c5f5ae4811ffaebd6b8b8d5e1fdcef976c095ab4e0f149c5
title: Gift Designations in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_manage_designations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_manage_designations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15be4d95ccce85dae4064ee6490b2e09522ee16666008d740ecd3bcbbe1993bc
description: A gift designation is a fund that represents a specific purpose for a gift, such as an earthquake relocation fund and a fund for after-school care in an underserved community. Quickly allocate incoming donations to specific funds with gift designations.
products:
  - Education Cloud
release: "264"
---
# Gift Designations in Education

A gift designation is a fund that represents a specific purpose for a gift, such as an earthquake relocation fund and a fund for after-school care in an underserved community. Quickly allocate incoming donations to specific funds with gift designations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47033e39">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d47033e39 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d47033e39 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions with Education Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Select the gift designations to associate with gift commitments, campaigns, and opportunities so that all related incoming gifts are automatically allocated to these designations. For gifts that require multiple designations, define the percentage of each allocation. Percentage fields support up to eight decimal places for precise splitting of large or complex gifts. These allocations are called Gift Default Designations. Every gift requires at least one allocated designation.

By default, a gift transaction inherits the gift default designations defined in the associated gift commitment, if any. You can also allocate a new gift designation or override existing allocations for gift transactions. These allocations are called Gift Transaction Designations.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)

Important Mark one gift designation as the org-wide default designation for all unrestricted gift amounts received. Set this designation before you begin entering gifts in Fundraising. For steps, see [Create a Gift Transaction](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_create_a_gift_transaction.htm&release=264.0.0&type=5 "Create a gift transaction for a one-time gift payment, an installment of a gift commitment, if an installment doesn’t exist, or for a non-revenue gift. Fundraising automatically creates a gift transaction when you create a gift entry or schedule a gift commitment.").

Only one gift designation can act as the org-wide default. However, processing a high number of records on a designation can cause data skew. To prevent this issue, create default designations, as necessary, based on the volume of records processed on the designation. If you change the org-wide default designation, existing gift allocations are unaffected. Only new allocations use the updated org-wide default designation.

Fundraising provides an automated, efficient, and accurate way to reconcile donations with designations. Based on the allocations, data across the gift entry, gift commitment, gift transaction, and gift designation records is synchronized to provide accurate impact reporting to donors. A gift transaction designation is the source of truth for updating gift designation record rollups.

- **[Gift Designation Hierarchy in Education](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_gift_designation_hierarchy.htm&release=264.0.0&type=5)**  
    Hierarchical logic determines how gift commitments inherit gift default designations. Hierarchical logic also determines how gift transactions inherit gift transaction designations. You can manually override these designations.
- **[Create Gift Designations in Education](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_create_org_wide_default_other_gift_designations.htm&release=264.0.0&type=5)**  
    Specify how donors want their donation to be spent. You can identify a gift designation that's used for all unrestricted gifts and set it as the org-wide default before you begin entering gifts in Fundraising.