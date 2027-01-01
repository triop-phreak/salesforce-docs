---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e186515aac52ded208b1d7f0e666d4480448cc9042815f286e328a62783559d
title: Review Certificate Login Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_certificate_based_auth_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1e3ce3aa101cbf44ad98124db348a4a036bc65b11ce489c527e9aea23c15ca0
description: When you enable certificate revocation status checks, Salesforce prevents logins with certificates that are revoked or can’t be validated. To see why a certificate login failed, check your org’s Login History page. Review these login errors.
products:
  - Security
release: "264"
---
# Review Certificate Login Errors

When you enable certificate revocation status checks, Salesforce prevents logins with certificates that are revoked or can’t be validated. To see why a certificate login failed, check your org’s Login History page. Review these login errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience in <strong>All</strong> editions</td></tr></tbody></table>

Certificate revoked or invalid

Either the certificate doesn’t contain any Online Certificate Status Protocol (OCSP) or Certificate Revocation List (CRL) endpoints, or it’s revoked. If you verified that the certificate has valid endpoints and isn’t revoked, sometimes you must provision intermediate certificates from the certificate authority (CA) through Salesforce. Contact Salesforce Support to learn more.

Certificate check failed

The certificate’s OCSP or CRL endpoints refer to a CA that isn’t reachable. If the CA’s server is offline, you can disable revocation status checks until the issue is resolved.

#### See Also

- [View Details About User Authentication Certificates](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_view.htm&release=264.0.0&type=5 "You can view all user authentication certificates uploaded for your org, and you can view certificates assigned to a single user. From these views, you can see when the certificates were uploaded and when they expire. You can also rename and delete certificates.")
- [Download a User Authentication Certificate](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_download.htm&release=264.0.0&type=5 "You can download the PEM-encoded X.509 digital certificate previously uploaded to your org.")