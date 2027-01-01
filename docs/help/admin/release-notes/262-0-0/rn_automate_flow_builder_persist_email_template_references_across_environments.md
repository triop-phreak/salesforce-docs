---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d2a4e69002f0b336101ef70fb7c4cf5e1007efbdb8201fea20c1c44460a902c
title: Avoid Manually Fixing Email Template References After Deploying Flows Across Environments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_builder_persist_email_template_references_across_environments.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_persist_email_template_references_across_environments.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6333801694e0329b31c722c87575ec54e3f9e804e39e2edbd1e791c4559057cf
description: Deploy flows with Send Email actions between environments without broken email template references. Select an email template name from a dropdown list in the Send Email action. The action stores the selected template as a reference that persists across deployment environments. Previously, the Send Email action saved the selected email template as a template ID. Because the ID changes during flow deployment from one org to another, the action broke and required manual updates.
products:
  - Cross Cloud
release: "262"
---
# Avoid Manually Fixing Email Template References After Deploying Flows Across Environments

Deploy flows with Send Email actions between environments without broken email template references. Select an email template name from a dropdown list in the Send Email action. The action stores the selected template as a reference that persists across deployment environments. Previously, the Send Email action saved the selected email template as a template ID. Because the ID changes during flow deployment from one org to another, the action broke and required manual updates.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Essentials, Pro Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**How:** To use a persistent reference, update your Send Email action to Action Version 3.0.1 and select an email template name.

![Send Email action showing Action Version 3.0.1 and the Email Template Name field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/rn_flow_build_send_email_template_name.png)

#### See Also

- [_Salesforce Help_: Send Email Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_sendemail.htm&type=5&language=en_US)