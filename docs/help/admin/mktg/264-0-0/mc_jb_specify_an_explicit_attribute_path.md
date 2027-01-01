---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f83602b5daf5bb7e4e5fd3d6582f46012c77d59ac73464e54dd603e48670453
title: Specify an Explicit Attribute Path
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_specify_an_explicit_attribute_path.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_specify_an_explicit_attribute_path.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d502cc23fe4d2498d016d9de7d184e44d1b5d7ae72eb1857b051044019058858
description: Where multiple paths to an attribute exist, some filters have an ambiguous path in the filter expression. For instance, the filter could use an attribute other than the one you intended to determine which path a contact takes. If your filter’s configuration resulted in an ambiguous path, use these instructions to make the path explicit.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Specify an Explicit Attribute Path

Where multiple paths to an attribute exist, some filters have an ambiguous path in the filter expression. For instance, the filter could use an attribute other than the one you intended to determine which path a contact takes. If your filter’s configuration resulted in an ambiguous path, use these instructions to make the path explicit.

These activities don’t support setting explicit paths.

- Wait By Attribute Activities
- Sales Cloud Activities
- Attribute to Attribute Comparison Activities using Contact Builder attributes on the right side of the comparison
- Custom Activities and Update Contact Activities based on Contact Builder attributes

These activities default to using the shortest path to an attribute, even if that path isn't the path you selected when configuring the activity. We recommend that you create a single data extension with the necessary attributes for your journey that ensures the shortest path to your data.

1. Open a journey that includes a decision split activity with a filter. Activities that contain an ambiguous path argument display a warning symbol in the upper right of the activity icon on the canvas.
2. Create a draft of the journey.
3. Click each of the affected activities, then click the warning symbol next to the ambiguous argument.
4. From the Path dropdown at the top of the filter expression, select the desired attribute path.
5. Click **Done**
6. Save the journey.
7. Activate the new version of the journey. Stop previously running versions of the journey if necessary.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note If your filter’s configuration resulted in an ambiguous path, the existing filter still works. Following the August 2017 release, you can edit or confirm the filter path to ensure that they work as intended.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example

This example shows two paths to the Products attribute set within the same attribute group. The Product SKU is linked to a SKU in both the Abandoned\_Cart and the Order\_Details attribute sets. Both of those sets link back to All Contacts via the Contact Key.