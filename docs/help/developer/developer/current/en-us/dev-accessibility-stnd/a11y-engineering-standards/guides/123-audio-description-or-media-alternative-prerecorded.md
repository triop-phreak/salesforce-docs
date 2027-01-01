---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e4eee3a72e0992c9c4c1cf80e118ccdd3449290e83bb7206a1d04d3066a070f
title: 1.2.3 Audio Description or Media Alternative (Prerecorded) (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/123-audio-description-or-media-alternative-prerecorded.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/123-audio-description-or-media-alternative-prerecorded.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1aa2edbf37e98524e5ad01181b7fbd900e84e7acf8b83e6e007bd836c0e0a020
---
# 1.2.3 Audio Description or Media Alternative (Prerecorded) (A)

This guide explains how Salesforce handles Success Criterion (SC) 1.2.3 Audio Description or Media Alternative (Prerecorded). Because Salesforce requires WCAG AA, testing and remediation are tracked under [1.2.5 Audio Description (Prerecorded)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/125-audio-description-prerecorded.md).

## Important note

Because Salesforce adheres to WCAG AA, meeting the Level A requirement (1.2.3) via a text transcript is not enough. We require synchronized audio descriptions per SC [1.2.5 Audio Description (Prerecorded)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/125-audio-description-prerecorded.md). All testing and remediation get tracked under 1.2.5.

## Handling testing and bugs for 1.2.3

Because we aim for WCAG 2.2 AA rather than A (which is less strict), design and implementation of new prerecorded content must fall under the guidance in [1.2.5 Audio Description (Prerecorded)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/125-audio-description-prerecorded.md).

**Note for auditors:** When you assess existing content and test videos for audio description or media alternative bugs, follow this guidance:

| **Audio description** | **Text description** | **1.2.3** | **1.2.5** |
| --------------------- | -------------------- | --------- | --------- |
| No                    | No                   | Fail      | Fail      |
| No                    | Yes                  | Pass      | Fail      |
| Yes                   | No                   | Pass      | Pass      |
| Yes                   | Yes                  | Pass      | Pass      |
