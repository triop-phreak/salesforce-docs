---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 977c6dcfa7a75e80f0dd522dbbaf4909a8cdbc021344a12ffaa9f2d5c7d0c2d0
title: Personalize Content with Handlebars Merge Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_handlebars_merge_language.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_handlebars_merge_language.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54b8e0469ed43deb2887ac815442e0f985c454d106f25d9fa5b19ea2f72631b9
description: Customers are more likely to engage with your messaging when it’s personalized. Use Handlebars merge fields to personalize content you create in Account Engagement with information from your prospect records. You can also insert information about your company, like your business address, and create defaults to use when prospect records don’t contain certain values.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Personalize Content with Handlebars Merge Fields

Customers are more likely to engage with your messaging when it’s personalized. Use Handlebars merge fields to personalize content you create in Account Engagement with information from your prospect records. You can also insert information about your company, like your business address, and create defaults to use when prospect records don’t contain certain values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Handlebars Merge Language (HML) is on by default in business units created after June 12, 2020. If your business unit was created before that date, we recommend upgrading to HML for the latest functionality.

- **[Guidelines for Using Handlebars Merge Language in Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_guidelines_hml.htm&release=264.0.0&type=5)**  
    When using Handlebars Merge Language (HML) merge fields to personalize content in Account Engagement, keep these guidelines in mind.
- **[Handlebars Merge Fields in Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_handlebars_merge_fields.htm&release=264.0.0&type=5)**  
    Handlebars Merge Language (HML) offers fields that represent business unit information, user information, and data from prospect records. To further personalize your content, create merge fields for any custom prospect or prospect account field not set to record multiple responses.
- **[Use HML Conditional Merge Fields](https://help.salesforce.com/s/articleView?id=mktg.pardot_hml_conditional.htm&release=264.0.0&type=5)**  
    You can use Handlebars merge fields to create simple conditional logic statements in your Account Engagement content. These statements render default content when prospect records don’t contain a value for certain fields.
- **[How User Merge Fields Populate in Account Engagement Emails](https://help.salesforce.com/s/articleView?id=mktg.pardot_user_merge_fields.htm&release=264.0.0&type=5)**  
    When sending an email, the way your user Handlebars Merge Language (HML) fields populate depends on a few factors. Is the recipient assigned to a user? Is the email sent from a user or from a general name and address? When choosing a From address sender, the email send logic cascades to the next specified sender.
- **[HML Merge Field Modifiers in Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_merge_field_modifiers.htm&release=264.0.0&type=5)**  
    The merge field values you embed in your content can vary in format and use. Modifiers are strings added to merge fields that tell the system how to format the output. Handlebars Merge Language (HML) supports modifiers that protect sensitive information and keeps your embedded data clean for people to read.

#### See Also

- [Personalize Account Engagement Emails with Variable Tags](https://help.salesforce.com/s/articleView?id=mktg.pardot_variable_tags.htm&release=264.0.0&type=5 "With variable tags, you can use content from your prospect records to personalize your emails and insert standard company information in email templates. Variable tags are part of a legacy merge language and aren’t available in business units created after June 12, 2020.")