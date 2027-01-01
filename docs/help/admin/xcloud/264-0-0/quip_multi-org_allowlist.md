---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32786f13b32fd99a60ebf517be5d102fb0ed52c495e25dd19619eff1c9d86f92
title: Multi-Org Allowlisting in Quip
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_multi-org_allowlist.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_multi-org_allowlist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 093a28f3d4958100fda1b2f4a237109a15ccb13a6b9d1142fe831dddeb22e073
description: Use allowlists to manage what Salesforce data your users can access from Quip. Add preapproved orgs to your allowlist or disallow orgs that you don’t want your users to pull data from. Allowlists ensure that company-critical data stays secure and users access only the Salesforce data in Quip that you approve.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Multi-Org Allowlisting in Quip

Use allowlists to manage what Salesforce data your users can access from Quip. Add preapproved orgs to your allowlist or disallow orgs that you don’t want your users to pull data from. Allowlists ensure that company-critical data stays secure and users access only the Salesforce data in Quip that you approve.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

See which Salesforce orgs your users connected to Quip and which are admin-connected. To prevent users from embedding sensitive Salesforce data in Quip documents using live apps and Salesforce integrations, disallow the org from the Quip Admin Console. After you turn on allowlisting, users can connect to and pull data only from the orgs on that allowlist.

To redirect users to a specific Salesforce login page when they log in to their Quip site, mark the Salesforce org as the default.

- **[Create a Salesforce Org Allowlist for Your Quip Site](https://help.salesforce.com/s/articleView?id=xcloud.quip_multi-org_allowlist_setup.htm&release=264.0.0&type=5)**  
    To manage access to Salesforce data in Quip, add Salesforce orgs to an allowlist or disallow orgs that you don’t want your users to access.
- **[Mark a Salesforce Org as the Default](https://help.salesforce.com/s/articleView?id=xcloud.quip_default_org.htm&release=264.0.0&type=5)**  
    To redirect users to a specific Salesforce login page when they log in to their Quip site, mark the Salesforce org as the default. Then the Salesforce Single Sign On (SSO) users can automatically connect the default Salesforce org to Quip.
- **[Multi-Org Allowlist Considerations](https://help.salesforce.com/s/articleView?id=xcloud.quip_multi-org_allowlist_considerations.htm&release=264.0.0&type=5)**  
    When setting up your Salesforce org allowlist in the Quip Admin Console, keep these allowlist action considerations in mind. Also, some actions have more considerations that are described in their reference topics.