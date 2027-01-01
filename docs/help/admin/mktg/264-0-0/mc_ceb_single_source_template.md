---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f955970a1d2e51d286a3687c4a5e2bc478c1293c36efc3efb730fefe72df0abb
title: Single Source Template Strategy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ceb_single_source_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_single_source_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e385bde94ab0bcbad6f857460c2d5853a0819348c5bfe5b043e676e707d5860f
description: A Single Source template allows you to create content once and reuse the content for multiple emails, contexts, and audiences. For example, if you’re sending a campaign to multiple countries that have multiple languages, each language requires a separate email which can total 200 emails or more. The number of emails increases when you segment into commercial and transactional or other customer-based profiles. To reduce unnecessary work, create a single source template that never changes, and create new emails based on the template.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Single Source Template Strategy

A Single Source template allows you to create content once and reuse the content for multiple emails, contexts, and audiences. For example, if you’re sending a campaign to multiple countries that have multiple languages, each language requires a separate email which can total 200 emails or more. The number of emails increases when you segment into commercial and transactional or other customer-based profiles. To reduce unnecessary work, create a single source template that never changes, and create new emails based on the template.

## Single Source Template

![Thank You](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)

Thank You Special thanks to [Trailblazer Karol Cholewa](https://trailhead.salesforce.com/trailblazer-community/users/0053000000CUjxB/feed?tab=feed) for contributing this content.

For each country in your campaign, create a paste HTML template that contains the same HTML layout, CSS, media queries, and other personalization. Add country specific headers and footers to each template, then name and save each basic template. To create emails for new campaigns, duplicate the basic template of the desired country and add campaign specific content.

## Business Unit Component Sharing Strategy

To organize your single source templates and components, you can create a business unit for each country and use these sample guidelines and permissions:

- The single Paste HTML Template is stored at the parent business unit level and shared with all child business units.
- Reference blocks with localized headers and footers for each country are stored in the parent business but shared only with specific business units. This allows for easier management and prevents unauthorized users from making changes. For example, a content box with a German header is shared only with your Germany business unit (View and Send folder permission). See the Shared Folder Permissions table.
- All updates to the shared HTML template are replicated in emails that use this template across all business units. When the HTML template is edited, you are notified in the email with an **Update Email Now** link.

![template changed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/mc_content_creation/images/update.png)

Shared Folder Permissions     
| EMEA | Germany | Italy | Spain | UK |
| --- | --- | --- | --- | --- |
| HTML Template | x | x | x | x |
| Header-DE-de | x |   |   |   |
| Footer-DE-de | x |   |   |   |
| Header-IT-it |   | x |   |   |
| Footer-IT-it |   | x |   |   |
| Header-ES-es |   |   | x |   |
| Footer-ES-es |   |   | x |   |
| Header-UK-en |   |   |   | x |
| Footer-UK-en |   |   |   | x |

## Single Source Template Advantages

- Centralized template management - Allows you to make changes to the shared template, headers, and footers from a single parent business unit.
- Access control - Only admins with access to the parent business unit can make changes to the shared template, footer, and headers.
- Simplicity - Quick and easy to deploy edits like email hacks and branding style changes.
- Cost efficiency - Use less resources in template creation and maintenance.

## Single Source Template Disadvantages

- Because each country specific template requires a language declaration in the head tag (for example, lang="en"), you can’t use a Single Source template to serve multiple languages. Alternatively, you can declare language at a lower content level like header, body blocks, or footer.
- For some users, creating emails from an existing email is not as intuitive as creating from a template.
- Users need to pay attention to email properties and ensure that the template is always up to date.

#### See Also

- [Headers and Footers](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_headers_and_footers.htm&language=en_US)