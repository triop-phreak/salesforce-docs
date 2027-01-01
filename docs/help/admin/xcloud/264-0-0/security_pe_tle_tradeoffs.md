---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 851dd343bb97b29f52c7b5295a67be9c2c88db2b362bbcba94c07986d4c42a33
title: Database Encryption Tradeoffs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_tle_tradeoffs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_tradeoffs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85a67b97f88e67b86e2e2aa1505610b1400bc68d8a13e99b8a111574c847bb54
description: Database Encryption provides you with a way to secure your entire transactional database. Even so, there are some compromises to accept if you use it.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Database Encryption Tradeoffs

Database Encryption provides you with a way to secure your entire transactional database. Even so, there are some compromises to accept if you use it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions using Hyperforce.</td></tr></tbody></table>

- Once you have enabled Database Encryption, it remains in place. There is no option to turn it off at the present time.
- Database Encryption is a feature that’s only available in Salesforce Hyperforce cells. If you’re a customer in Salesforce First Party data centers and are interested in this functionality, request for a sandbox in Hyperforce to try it out.
- If you create a sandbox from a production org that already enables Database Encryption, Salesforce generates a new database encryption key for the sandbox. If you have configured your production Database Encryption to use Bring Your Own Key, you will need to set BYOK up on the Sandbox org after it is activated.
- After you enable Database Encryption, new data is encrypted right away. However, it takes a while for encryption to cover the preexisting data.
- There is no current capability for a customer to initiate a sync for Database Encryption.
- Database Encryption Keys can’t be Exported/Destroyed/Imported from the Shield Key Management page or via the API.
- Database Encryption doesn’t permit Key flavors that involve key revocation. As a result, options such as Cache-Only Keys (CoK) or External Key Management (EKM) aren’t supported.