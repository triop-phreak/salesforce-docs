---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 976622fe9892824b962f6b880feffb622acfd8cbf3a3f96e425ef18da8520337
title: Bring Custom UIs to Life with Quick Pages (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_quick_pages_beta.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_quick_pages_beta.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c20ea37ed847850b7c4a72fbea8c98943bcdd0d832745e2a4d8f57dc0455fbf
description: Go from business need to trusted solution fast by using natural language to build and refine custom pages in Salesforce for presentations, meeting prep, pipeline reviews, or whatever you need. With Quick Pages, you describe what you want, and the agent builds a React-based UI with the information, graphics, and layout you request, grounded in your Salesforce data. This feature, which is now generally available, includes some changes since the beta release.
products:
  - Cross Cloud
release: "264"
---
# Bring Custom UIs to Life with Quick Pages (Generally Available)

Go from business need to trusted solution fast by using natural language to build and refine custom pages in Salesforce for presentations, meeting prep, pipeline reviews, or whatever you need. With Quick Pages, you describe what you want, and the agent builds a React-based UI with the information, graphics, and layout you request, grounded in your Salesforce data. This feature, which is now generally available, includes some changes since the beta release.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Foundations or Agentforce 1. Limited free access is available in Performance and Developer editions. Unavailable in Alibaba Cloud and Salesforce Government Cloud.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note _Quick Pages uses_ [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US) _and is provided on separate infrastructure, with different security protections and physical hosting locations than those of the Services. Generative AI can produce inaccurate or harmful responses. Review the output for accuracy and safety. For information on data usage see_ [Einstein Generative AI Features,](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&type=5&language=en_US) _and for details on infrastructure, see_ [Salesforce Trust and Compliance Documentation](https://www.salesforce.com/company/legal/trust-and-compliance-documentation/).

**When:** This feature, which is generally available in December 2026, was initially a beta feature made available in November 2026.

**Who:** Users with the Create and View Quick Pages (Beta) permission set can create, edit, view, and share a page. Users with the View Quick Pages (Beta) permission set can view a page.

**How:** For orgs that were part of the Quick Pages beta, admins must reenable the org preference from **Setup** | **Quick Pages**.

On the Quick Pages tab, click **New Quick Page**. Describe the page that you want, review the live preview, ask for any necessary refinements, and save the page.

![Quick Pages interface, showing list of pages, chat panel, and live preview](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_264_quick_pages_ga_ui.png)

Share the pages that you create with individuals, public groups, or the whole org. Viewers see data on the page according to their own Salesforce access, following your org’s data and security model. So, some viewers can see more or less information than the page creator, depending on their org access. Quick Pages are read only.

If you have access to Agentforce Coworker, you also can ask it to create a page. Agentforce Coworker searches the data in your org, then gives you a link to the Quick Page tab, where the agent-created prompt builds your page.

Since the beta, page creators can now clone a page that they created or that another user shared with them. Admins can now delete pages that other users created, and all page creators can delete a draft page without first saving it. You also can download and delete your chat history with the Quick Pages agent.

As a generally available feature, Quick Pages is available at no additional cost up to a daily org limit. After that, there are two paid-plan options for users, Flex Credits or Unmetered. You can track your AI usage in Digital Wallet.

#### See Also

- [_Salesforce Help_: Quick Pages](https://help.salesforce.com/s/articleView?id=platform.quick_pages.htm&type-5&language=en_US)
- [_Agentforce Coworker Developer Guide_: Create a Quick Page with Agentforce Coworker (Beta)](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-create-quick-page.html)
- [_Salesforce Help_: About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&type=5&language=en_US)