---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8aa622c9475c7d8f41ebdf93500127181a1324c306e99dd193a1dcf64f22599
title: Customize or Disable Resubscribe Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_prospect_resubscribe_customize_forms.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_resubscribe_customize_forms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e3d2b372f17df80c71759ea2d529bb3a4f99c15675ffd20f755992ba365c2e8
description: After an admin enables automated prospect resubscribe for Account Engagement forms, marketing users can customize the messaging on each form. If resubscribe messaging isn’t needed for a particular form, the marketing user can disable it.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Customize or Disable Resubscribe Messaging

After an admin enables automated prospect resubscribe for Account Engagement forms, marketing users can customize the messaging on each form. If resubscribe messaging isn’t needed for a particular form, the marketing user can disable it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note To use this feature, [Handlebars Merge Language (HML)](https://help.salesforce.com/s/articleView?id=000380878&type=1&language=en_US) must be enabled for your business unit.

1. Open the Forms page.
    - In Account Engagement, select **Marketing** | **Forms** | **Forms**.
    - In the Lightning app, select **Content** | **Forms**.
2. Create or edit a form.
3. Click the **Fields** tab, then edit the Email field.
    
    ![Edit icon next to the email field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_forms_edit_email_field.png)
4. Click the **Resubscribe** tab.
    1. If you’re customizing the resubscribe messaging, select the **Use custom resubscribe message** checkbox, then input the text for the resubscribe prompt, link text, and the confirmation message.
    2. To disable automated prospect resubscribe for your form, deselect the **Give unsubscribed prospects the chance to resubscribe** checkbox.
5. Save your changes.

#### See Also

- [Create a Form](https://help.salesforce.com/s/articleView?id=mktg.pardot_create_form.htm&release=264.0.0&type=5 "To create and host a marketing form in Account Engagement, use the Form Builder.")