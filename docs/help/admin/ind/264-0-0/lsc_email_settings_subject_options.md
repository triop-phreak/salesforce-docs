---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b2d4b4cee18dd95692db058e9526fed7a0594bfac2c0338a8ce8057c3aa9a6b
title: Email Subject Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_email_settings_subject_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_email_settings_subject_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b191029d9c900d8ab42b7129f3936e9ee5a2252fa342dd66f4146b77acc69ad
description: Your email template ZIP files determine which predefined subjects your field users can select. Two settings control whether they can enter their own subject.
products:
  - Life Sciences
release: "264"
---
# Email Subject Options

Your email template ZIP files determine which predefined subjects your field users can select. Two settings control whether they can enter their own subject.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

If an email template's ZIP file includes one or more subjects, field users select a subject from a dropdown when they send an email. The subject marked as the default is selected automatically. If a template's ZIP file doesn't include more than one subject, there's no dropdown, and emails use the email subject that's defined in the template's details in the Admin Console. To add predefined subjects to a template, see [Supported Content in Email Templates](https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_supported_content.htm&release=264.0.0&type=5 "Add additional content into email template HTML and ZIP files.").

For templates with predefined subjects, field users can also select **Other** in the dropdown menu and enter their own subject manually. **Other** appears only when both of these settings are on.

- **Edit subject before sending** in the email settings. See [Configure Email Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_email_settings.htm&release=264.0.0&type=5 "Customize the behavior of email templates and the email queue, and define how field users can use email templates in the field. Optimize email delivery, tracking, and consent management. For granular control, apply settings for the entire org, for certain profiles, or for specific users.").
- **Edit subject line** in the email template details. See [Upload and Create Email Templates](https://help.salesforce.com/s/articleView?id=ind.lsc_email_templates_upload_create.htm&release=264.0.0&type=5 "Upload ZIP files to create email templates that help field users draft emails faster.").

When either setting is off, field users can select only from the predefined subjects.

#### See Also

- [Upload and Create Email Templates](https://help.salesforce.com/s/articleView?id=ind.lsc_email_templates_upload_create.htm&release=264.0.0&type=5 "Upload ZIP files to create email templates that help field users draft emails faster.")