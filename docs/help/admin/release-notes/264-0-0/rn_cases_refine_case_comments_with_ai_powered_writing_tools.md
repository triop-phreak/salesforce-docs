---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0712f821199d69839e1c9dfb579fa27b962f77db252227f012616bb7197e971b
title: Refine Case Comments with AI-Powered Writing Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cases_refine_case_comments_with_ai_powered_writing_tools.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cases_refine_case_comments_with_ai_powered_writing_tools.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af23b47e0902b3486ab71ce03a120c30ecfb6754644d17abbc3169d7548ed32b
description: Service reps can now use AI-powered writing tools directly in the case comment editor to polish, expand, or summarize comment drafts while preserving their intended meaning. Reps can also refine comments by entering specific instructions, based on the guidance that admins configure in the Refine Case Comment prompt template. The tools can revise either an entire comment or selected text. This feature helps teams communicate consistently and spend less time editing comments.
products:
  - Cross Cloud
release: "264"
---
# Refine Case Comments with AI-Powered Writing Tools

Service reps can now use AI-powered writing tools directly in the case comment editor to polish, expand, or summarize comment drafts while preserving their intended meaning. Reps can also refine comments by entering specific instructions, based on the guidance that admins configure in the Refine Case Comment prompt template. The tools can revise either an entire comment or selected text. This feature helps teams communicate consistently and spend less time editing comments.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Agentforce for Service and Einstein for Service enabled.

**Who:** Users need the Prompt Template User permission set.

**How:**

- Turn on **Einstein** for your org.
- In **Prompt Builder**, review or edit the instructions in the out-of-the-box **Refine Case Comment** prompt template.
- In **Support Settings**, select **Agentforce Writing Tools for Case Comments**. In the case comment editor, reps click **Revise** or **Refine with Instructions**. Reps review the suggested text, and then accept or reject it before posting the comment.

![Agentforce Writing Tools for Case Comments checkbox in Support Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_cases_refine_with_ai_setting_in_support_settings.png) ![Revise and Refine with Instructions options in the New Case Comment window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_cases_refine_case_comment_tools_in_case_comment_window.png)