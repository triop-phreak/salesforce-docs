---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5304002ef8f1374f4ce1a524f44d94896a0a5261ce19bcc3dbf2a88c412b5a37
title: Tax Status Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_tax_status_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_tax_status_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7b4f233825f9dc75f225c3ea71bc5c1f92482670ec6b53be75257f0fe8adf1e
description: Use the Candid Charity Check API to verify the tax status and eligibility of nonprofit organizations. When you integrate Candid data into your Grantmaking org, your staff can confirm that grantees are in good standing before you disburse funds without leaving Salesforce.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Tax Status Verification

Use the Candid Charity Check API to verify the tax status and eligibility of nonprofit organizations. When you integrate Candid data into your Grantmaking org, your staff can confirm that grantees are in good standing before you disburse funds without leaving Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

The Charity Check API validates nonprofit status against these compliance databases.

- IRS Publication 78
- IRS Business Master File
- Internal Revenue Bulletin
- Automatic Revocation of Exemption List
- OFAC Specially Designated Nationals List

In addition to compliance status, the API returns organization details such as tax-exempt subsection, foundation code, deductibility limitations, and religious organization status.

You can use the same integration pattern described in these topics with other Candid APIs that return JSON or plain text data, such as the Premier and Demographics APIs.

## Candid Charity Check Considerations

- The Charity Check PDF API returns PDF data, which Salesforce External Services don’t support. To call the Charity Check PDF API, use custom Apex instead.
- Nonprofit Cloud for Grantmaking doesn’t include a Candid API license. Obtain a Candid API subscription separately through Candid.