---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fbc72a0b17a8004a056d06c2d4193a4f72b772b9c31acb9c2a5bd76d20755dc
title: Restrict External Sharing from Your Quip Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_restrict_external_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_restrict_external_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff29c2b106a45feb560501f1dbc723f1a0d0b2f51e426c939c905831d27d6592
description: When you restrict external sharing, your users can’t share documents or folders with people outside your site. Restricting external sharing also prevents your users from creating publicly shared links and adding documents or folders to shared folders that are owned by other companies.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Restrict External Sharing from Your Quip Site

When you restrict external sharing, your users can’t share documents or folders with people outside your site. Restricting external sharing also prevents your users from creating publicly shared links and adding documents or folders to shared folders that are owned by other companies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Quip on web</strong></td></tr></tbody></table>

1. Go to https://admin.quip.com.
2. Log in using your Quip admin email and password.
3. From Settings, select **Sharing**.
4. Turn on **Restricted External Sharing**.
5. When external sharing is restricted, your users see an error message when they try to share a document or folder with users outside of your organization. To add a custom help link to the error message, next to Learn More Link, click **Edit**.
6. You can let your users share content with specific external users or organizations. Next to External User and Domain Allowlist, click **Add**.
    
    - To add an entire organization to the allowlist, enter the company’s email domain.
    - To add an individual user, enter their email address.
    
    Organizations and users on the allowlist can’t share your content with anyone else.
7. If you have other Quip managed sites, you can choose whether your site’s users can share content with these sites. Under Managed Sites Sharing, click **Edit**, and select a sharing setting.