---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c85fa74582260577537e29c053ce56af24db19d245ef59c9bf7e2e39676c606
title: Administer Compliance and Approvals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_approval_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_approval_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a7a837a474173371f1a962604a87c24af2f1919ffc3abbd2dc8ca98a8fa03a9
description: Ensure that your content remains on brand and legally compliant. Use a Salesforce Approval Process to route Distributed Marketing content to other Salesforce users to review, automatically block sends containing customer-defined restricted words, and define a list of domains that user-defined images can come from.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Administer Compliance and Approvals

Ensure that your content remains on brand and legally compliant. Use a Salesforce Approval Process to route Distributed Marketing content to other Salesforce users to review, automatically block sends containing customer-defined restricted words, and define a list of domains that user-defined images can come from.

- **[Enable Manual Approval](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_approvals_general.htm&release=264.0.0&type=5)**  
    Ensure that content sent through Distributed Marketing is compliant by routing sends through other Salesforce users for review. To enable manual approval, create an approvals process for Distributed Marketing content. Then enable manual approvals in the Distributed Marketing Administration app. Designated approvers review content before it's sent.
- **[Define Restricted Words](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_restrict_words_general.htm&release=264.0.0&type=5)**  
    Define a list of words that, when detected in Distributed Marketing rich or plain text areas, automatically disable sending through Distributed Marketing. You can define specific words to restrict, and you can use standard regular expressions to prevent business users from sending information that’s deemed sensitive, such as account numbers.
- **[Define Valid Image Domains](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_define_valid_image_domains.htm&release=264.0.0&type=5)**  
    Provide up to 10 domains that business users can add images from when providing a custom image via a URL. If a business user enters a URL with an invalid domain, sending features are disabled.