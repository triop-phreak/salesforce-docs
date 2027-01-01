---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 560a4f40a5e1ba79f246ac8220fafa19e3ece1666adf2593d98ccfee2d45d47a
title: Deployment Considerations for External User Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_exp_considerations_for_partner_and_customer_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_exp_considerations_for_partner_and_customer_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3671e496d156e02602820091326ac8076781444cff0ff675f51f49265ed08589
description: Review these considerations before rolling out Partner Community or Customer Community Plus access to Revenue Cloud.
products:
  - Revenue Cloud
release: "264"
---
# Deployment Considerations for External User Access

Review these considerations before rolling out Partner Community or Customer Community Plus access to Revenue Cloud.

- Confirm whether your org uses RCA, RCB, or both before you build your permission sets. Configuring RCB modules, such as Rating, Billing, and Usage, in an org without Revenue Cloud Billing wastes setup time and leaves non-functional permissions in place. Cross-check your org's licenses against [RCA vs. RCB: Which license do you need?](https://help.salesforce.com/s/articleView?id=ind.rev_setup_rca_vs__rcb_which_license_do_you_need.htm&language=en_US) first.
- Remember that record sharing is separate from permission sets, so completing the profile and permission set steps doesn't automatically expose records. Confirm that your organization-wide defaults, sharing sets, and sharing rules grant the record-level access your partners and customers need, such as [Catalog Record Sharing](https://help.salesforce.com/s/articleView?id=ind.product_catalog_record_sharing_in_product_discovery.htm&language=en_US).
- Verify license-specific system permissions in your org before launching. A few permissions in [System Permissions for Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_exp_system_permissions_for_revenue_cloud.htm&language=en_US) apply only to a specific license family, such as Customer Community Plus, rather than Partner Community. Confirm the exact permission labels available for each license in a live org before rolling out to production.
- Keep in mind that the assigned user license limits what a permission set can grant. If an expected permission doesn't appear while you build a permission set, it's a license limitation rather than a configuration mistake, because permission sets can't grant access beyond what the license allows.
- Test access with real external users before a broad rollout. Validate the setup with both a Partner Community user and a Customer Community Plus user, if applicable, to confirm they can see only the objects, fields, and records they need.
- Treat your custom permission sets as living configurations, and revisit them whenever RCA or RCB introduces new features or objects.