---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ea2aee99053a2c8df7f71f8c0fa7883a32bedc828c39b0e873489bcfc24963b
title: Create a Smart Capture Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_cp_create_a_smart_capture_form_in_cloudpages.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_cp_create_a_smart_capture_form_in_cloudpages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d94ce6ed25dc9634cd40ed86c49edf908af84b58208eef20592381a60efa9c4a
description: To start a customer journey with people who submit a form, configure a Smart Capture form and then set it as an entry event in Journey Builder. You can add a Smart Capture form to any landing page in CloudPages.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Smart Capture Form

To start a customer journey with people who submit a form, configure a Smart Capture form and then set it as an entry event in Journey Builder. You can add a Smart Capture form to any landing page in CloudPages.

When you configure the Smart Capture form, store the data in a sendable Event Source data extension.

1. [Create a data extension](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_create_a_new_data_extension.htm&language=en_US) using these guidelines.
    1. Select **Create from New**, select **Is Sendable?**, and keep the default retention settings.
    2. Configure details for each attribute. You can hide or reveal attributes when you create forms later, so include as many relevant data points as you want.
    3. For the Send Relationship, relate Email Address with Subscriber Key.
2. Create or edit a landing page or microsite, and add a Smart Capture block.
3. To use the form in a journey, select **Use in Journey Builder**.
4. For Data Target, select **Data Extension**, and then select the data extension that you created.
5. Select the attributes that you want to appear as fields on your form.
6. If needed, add hidden fields, such as a source name or a relevant ID.
    1. Click **Add Hidden Attribute**.
    2. Select an available field.
    3. Enter the value to submit, and then click **Done Editing**.
7. On the Submit Options tab, customize the confirmation message.
8. Add other styles or HTML as needed.

- **[Use a Smart Capture Form in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_cp_use_a_smart_capture_form_as_a_journey_builder_entry_event.htm&release=264.0.0&type=5)**  
    You can initiate activities after someone submits a Smart Capture form on a landing page. For example, send a confirmation email or add the person as a lead or contact in Sales Cloud. You can add a Smart Capture form only to a multistep journey.