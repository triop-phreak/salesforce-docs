---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88569ad0235c8d65773a5820856b0a643ff7f8319a8f0e350eca3b1961a62fd8
title: Disable, Delete, or Reset Einstein Content Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ceb_reset_einstein_content_tagging.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_reset_einstein_content_tagging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de4d615bbdf1bf74c98010ac37ab0cc6c0173bf432d069bbf0cf9dca309d0eff
description: You can pause automatic tagging, remove existing automatically generated tags, or reset Einstein-generated tags within a single business unit. Pause automatic tagging by disabling Einstein Content Tagging (ECT). Then you can resume tagging, delete tags, or reset tags.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Disable, Delete, or Reset Einstein Content Tags

You can pause automatic tagging, remove existing automatically generated tags, or reset Einstein-generated tags within a single business unit. Pause automatic tagging by disabling Einstein Content Tagging (ECT). Then you can resume tagging, delete tags, or reset tags.

- To delete existing tags, turn off ECT first.
- To modify tagging settings, delete existing tags. But to modify tagging language or tagging location, it’s not necessary to delete tags.
- Deleted tags can’t be restored.
- Wait 24 hours after deleting the tags to re-enable ECT. If you delete tags before Einstein Content Tagging is re-enabled, all images are retagged using the settings defined.
- If you don’t delete images before re-enabling ECT, ECT resumes tagging using the previous settings. Previous tags are updated only if the image is modified.

1. In the Setup app, expand Einstein and click **Einstein Content Tagging**.
2. Turn off Einstein Content Tagging.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)
    
    Tip To temporarily pause automatic tagging, stop here. Turn ECT back on any time.
3. Click **Delete**.
4. Click **Delete Tags**.
5. Click **Delete**.
    
    Deleting tags for your business unit can take up to 24 hours.
6. If necessary, update the tagging settings, location, and language.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)
    
    Tip You can modify tagging settings after deleting existing tags.
7. Turn on Einstein Content Tagging.