---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e0492e70a38c25c31725788925d600c4ce525956f69982117bc8435ca1a7c78
title: Determine How to Block Attacks in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_determine_how_to_block_attacks.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_determine_how_to_block_attacks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27e86d23a93cc314ac9125aaa400a89c2304c7da75e6edb5f973d2aa46b5a194
description: While Salesforce B2C Commerce provides security protections, customers are responsible for configuring security controls and for not removing security controls that are enabled by default. You must consider all of these aspects to maintain the security of your B2C Commerce instance.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Determine How to Block Attacks in B2C Commerce

While Salesforce B2C Commerce provides security protections, customers are responsible for configuring security controls and for not removing security controls that are enabled by default. You must consider all of these aspects to maintain the security of your B2C Commerce instance.

Keep the following security questions in mind while working with Salesforce B2C Commerce.

- How can you block attackers at the edge, preventing them from even being able to access your instance over the network?
- How can you make sure that an attacker can't read or modify sensitive information exchanged between shoppers and your site, or between users and Business Manager, such as credit card data and personally identifiable information (PII)?
- Are the shoppers and users who they claim to be?
- Are they authorized to perform the action they’re attempting to perform?
- Can an attacker limit or deny access to legitimate shoppers or users?
- If there's an attack, can you use audit logs to determine what happened?

To better understand B2C Commerce security concepts, it helps to understand the platform architecture. Take a look at the Salesforce B2C Commerce for Developers trail for more information.