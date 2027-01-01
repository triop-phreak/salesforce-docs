---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 741603a8fa5a901cd447af0524dab0d86901b60452bb5ec89c04c6610bb99475
title: Email Link Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_emails_link_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_emails_link_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c27cc32e30017001b50c7d01d4036de55c30907b386306a09484139316b3b692
description: Account Engagement uses your tracker subdomains to rewrite and uniquely track link clicks in emails. Some links aren't rewritten, based on where they come from or how they're formatted, and can’t be tracked.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Email Link Tracking

Account Engagement uses your tracker subdomains to rewrite and uniquely track link clicks in emails. Some links aren't rewritten, based on where they come from or how they're formatted, and can’t be tracked.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Tracked links are associated with individual prospects. Members of your organization must never forward an email sent with Account Engagement or post a tracked link from an email online via social media or your website. Posting or forwarding a tracked link can cause a [visitor association change](https://help.salesforce.com/s/articleView?id=000382738&type=1&language=en_US).

 
| URL Scenario | Is the Link Rewritten |
| --- | --- |
| Wrapped in a <blockquote> tag | No |
| Inside an embedded CSS <style> tag | No |
| Inside commented-out code | Yes |
| Populated with user PML variable tags or HML merge fields | No |
| In plug-in email | Yes |
| Populated with dynamic content | Yes |
| Populated with a snippet | Yes |
| Populated with variable tags (full URL, not in dynamic content) | No |
| Populated with HML merge fields (full URL, not in a snippet or dynamic content) | No |
| Populated with PML variable tags or HML merge fields (partial, placed at the end of the URL, without slashes, not in dynamic content) | Yes |
| Populated with a prospect field PML variable tag or HML merge field inside dynamic content | Yes |
| Populated with a prospect account field PML variable tag or HML merge field inside dynamic content | No |

You can prevent tracking a link by removing http or https from the beginning of your link before sending the email. You can also surround the link with a <blockquote> tag in the source code of the email template. Account Engagement doesn’t rewrite links that end with these extensions:

- .bmp
- .css
- .dtd
- .eot
- .gif
- .ico
- .jpeg
- .jpg
- .js
- .otf
- .png
- .svg
- .ttf
- .woff

Certain special characters and character strings signal the end of a URL when the system rewrites links. To prevent links being truncated, avoid these special characters and strings in your URLs:

- "
- '
- )
- <
- \>
- ‘
- ’
- “
- ”
- \-->
- &nbsp;
- &quot;
- &lt;
- &gt;
- &lsquo;
- &rsquo;
- &ldquo;
- &rdquo;
- \--&gt;