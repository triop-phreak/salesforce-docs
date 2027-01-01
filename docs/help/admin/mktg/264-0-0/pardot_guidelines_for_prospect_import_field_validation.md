---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5ae676b930050552e51c5587ea69a2c53439757d5593e29bf0f6407cb9571e9
title: Guidelines for Prospect Import Field Validation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_guidelines_for_prospect_import_field_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_guidelines_for_prospect_import_field_validation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88d11807a11f5fa1ca0596da06e5fcda7467ca1711e242e0a2d63003513498f8
description: When working with prospect import field validation, keep these guidelines in mind.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Guidelines for Prospect Import Field Validation

When working with prospect import field validation, keep these guidelines in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

- If a prospect’s field value fails to validate, the prospect isn’t imported.
- An import with errors can take longer to finish than an import without errors.
- Import errors are listed in the import error .csv. A link to the file is included in the import confirmation email.
- When reimporting prospects from the import error report, don’t map the error type and error description columns.
- Validation is case-insensitive, but values are stored in the case matching the predefined value.