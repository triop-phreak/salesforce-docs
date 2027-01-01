---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d278515e505043b3976ace167f020ff4338cc711b733903b0cad8417dc9c3ba7
title: Undo Refund Line Applications with Unapply Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_billing_unapply_refund_line.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_unapply_refund_line.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d58fe306fa772cb7cdd26af81736778cc09ca463ac8112ac3c1ac07b7e27b7c3
description: Correct a refund application without starting over. Unapply a refund line payment to reduce the refund balance automatically and update the total unapplied amount on the refund. The original refund line payment shows that it has been unapplied.
products:
  - Cross Cloud
release: "264"
---
# Undo Refund Line Applications with Unapply Support

Correct a refund application without starting over. Unapply a refund line payment to reduce the refund balance automatically and update the total unapplied amount on the refund. The original refund line payment shows that it has been unapplied.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Billing license.

**Who:** To unapply a refund line payment, you need the Payment Admin or the Payment Operations User permission set.

**How:** Create a refund line payment record. Set Type as Unapplied, and set Associated Refund Line Payment to the original refund line payment of type Applied. Set the Unapplied Date on or after the applied date. The amount, applied date, refund, payment, associated account, and currency on the unapplied refund line payment must match the associated refund line payment.

#### See Also

- [_Salesforce Help_: Unapply a Refund Line Payment](https://help.salesforce.com/s/articleView?id=ind.billing_unapply_refund_line.htm&language=en_US)