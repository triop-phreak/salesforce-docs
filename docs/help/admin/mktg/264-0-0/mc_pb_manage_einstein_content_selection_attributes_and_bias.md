---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c484ceb3db205c9982d6eac83f227c177029972ba215678fbc5f1975aa397f19
title: Identify Attributes That Can Introduce Bias
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_manage_einstein_content_selection_attributes_and_bias.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_manage_einstein_content_selection_attributes_and_bias.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d37fe90114a58e23230efb899f8b249ea7d217fe667e099de694bc4624d0ec6
description: To help you ensure that your customer profile attributes don’t facilitate intentional or unintentional bias, Einstein Content Selection scans and flags English language profile attributes that can introduce bias. Einstein scans attribute names and attribute values, then notifies you that an attribute you created can introduce bias so that you can decide whether to include, edit, or exclude the attribute.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Identify Attributes That Can Introduce Bias

To help you ensure that your customer profile attributes don’t facilitate intentional or unintentional bias, Einstein Content Selection scans and flags English language profile attributes that can introduce bias. Einstein scans attribute names and attribute values, then notifies you that an attribute you created can introduce bias so that you can decide whether to include, edit, or exclude the attribute.

Salesforce defines bias as using a person's immutable traits to classify them or market to them. Because Einstein bases its selections on the profile attributes that you create, it’s essential that the attributes you create don’t permit or enable harmful bias.

To help you ensure that you don’t introduce bias, Einstein Content Selection flags an attribute if that attribute could intentionally or unintentionally introduce bias when used. Attributes are flagged when the attribute itself as a category could contribute to bias or when the attribute’s values could contribute to bias.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_example.png)

Example A marketer creates an attribute called postal code. In the United States and other countries, postal codes have historically been used for many purposes, including as an indicator of their residents’ race or financial status. For this reason, using a person’s postal code as a factor in marketing to them can influence Einstein Content Selection selections unfairly. So postal code is flagged as a potentially sensitive profile attribute.

![Image shows polstal code attribute with hover text that says Be mindful when using attributes that can introduce bias. Click to Learn more.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/mc_pb_flgged_attribute_2.png)

When an attribute that you create is flagged, Einstein Content Selection still allows you to save and use the attribute. Salesforce customers can use a flagged attribute as a way to ensure that they aren’t enabling conscious or unconscious bias. For this reason, the app flags attributes so you can evaluate all the ways that they could be used, then make a responsible decision to keep or discard them.

A guideline that can promote responsible use of attributes is to focus your marketing on behavioral and preferential attributes, not just demographic attributes such as age or gender. Examples of behavioral and preferential attributes include activity preferences and favorited content.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_important.png)

Important Einstein Content Selection evaluates the attribute names you supply, including synonyms, abbreviations, and formatting in its analysis to detect possible bias. Attributes are scanned against a list of English language attribute names only.

## Potentially Sensitive Attributes

The following attribute names are flagged, as are their synonyms, abbreviations, and the formatting consistent with their use in English.

| Potentially Sensitive Attributes |
| --- |
| First or Last Name |
| Sexual Orientation |
| Age |
| Gender or Gender Identity |
| Race |
| Postal Code |
| Nationality |
| Religion |
| Marital Status |
| Disability |
| Status as Recipient of Public Assistance |
| Criminal Convictions |
| Trade Union Memberships |
| Medical Condition |
| Financial Status |
| Political Opinions |
| Philosophical Beliefs |
| Family Status, including pregnancy |
| Genetic Information |
| Citizenship Status |