---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0bd208603afc12dc26c25e649b5b461a48cc954f823a985a743e954d0f0e45b
title: Enable Partners to Create Joint Business Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_partner_cloud_partners_create_joint_business_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_partner_cloud_partners_create_joint_business_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e96ea787ce33c3d8a0cb6e28f362eef77f1df5a4a4e5606afcb2ac0294a2f97
description: Give partners more control over joint business planning with custom permission sets. Partners can create and delete Joint Business Plans and Account Plans. Joint Business Plan list views show opportunities for the partner account based on the shared entity.
products:
  - Cross Cloud
release: "264"
---
# Enable Partners to Create Joint Business Plans

Give partners more control over joint business planning with custom permission sets. Partners can create and delete Joint Business Plans and Account Plans. Joint Business Plan list views show opportunities for the partner account based on the shared entity.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**Who:** Partners who create or delete Joint Business Plans and Account Plans require custom permission sets. The standard permission sets provide read-only access.

**How:** Clone the Account Plans With Partners permission set, and grant partner users create, edit, and delete access to objectives and measures. Channel managers can create objectives by using calculation definitions and view the default records.

#### See Also

- [_Salesforce Help:_ Joint Business Plans](https://help.salesforce.com/s/articleView?id=xcloud.pc_jbp_parent.htm&language=en_US)