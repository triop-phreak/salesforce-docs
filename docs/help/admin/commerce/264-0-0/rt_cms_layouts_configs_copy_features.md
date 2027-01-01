---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba1ae7062b7c3a658946e088e84ecf371dc16c11e9ded97ef99df46e5c82f857
title: Copy Tool Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_configs_copy_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_copy_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec3c73430110d7d0f5ab9006b431e068dd71215482150339bbf28dc9c865a99e
description: The Point of Sale Copy Tools offer robust import and export capabilities, enabling users to efficiently manage and duplicate a wide range of artifacts. Users can easily create accurate copies, streamlining their workflow and ensuring consistency across projects.
products:
  - Commerce
release: "264"
---
# Copy Tool Features

The Point of Sale Copy Tools offer robust import and export capabilities, enabling users to efficiently manage and duplicate a wide range of artifacts. Users can easily create accurate copies, streamlining their workflow and ensuring consistency across projects.

## Export

Export Name

The name of your export bundle. For example Receipt Layout Feature.

Export Description

The description of your export bundle. For example All the layouts and settings to enable receipt layouts. 

Artifacts

The artifacts to be added to your export bundle.

## Import

Environment

The environment of the export bundle.

Export Name

The name of the export bundle. This is case-sensitive. 

Locale/Region \*

The locale/region of the export bundle. 

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note The asterisk denotes a required field. 

## Artifacts That Can Be Copied

Find details of the artifacts that can be copied and information on how they are copied.

### App Configs

The Copy Tools create an app config. However, they don't copy segmentation, including the token and active platforms. This prevents the copied app config from accidentally overwriting an app config in your destination environment that uses the same segmentation or is designated as the active one. To make the new config active, manually add the segmentation.

![A screenshot highlights the token field and active platforms for a app configuration.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_configs_copy_features_artifacts_app_config.png)

### Email Templates

The Copy Tools overwrites email templates with the same ID. Otherwise, it creates new ones.

### Export Field Mappings / Field Mappings

The Copy Tools overwrites however, you won't see the changes until the next feed is run. To see the changes immediately, manually upload the feed. Otherwise, you see the changes on the next scheduled upload.

### Layouts

The Copy Tools either creates or replaces a layout, depending on the layout ID.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip The Layout ID can be found in the URL. For example, in https://labs.predictspring.com/cms/layout/edit/1fbce906-7278-447b-bb05-73b0ca0b25e2 the ID is 1fbce906-7278-447b-bb05-73b0ca0b25e2.![A screenshot highlights the location of the layout ID in its URL.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_configs_copy_features_artifacts_layout_id.png)

If you import a layout and the ID doesn't exist on your destination, a layout is created with that same ID. If you import a layout and the ID exists on your destination, then it overwrites it. However, for Content Layouts, it replaces it and creates a new draft and publishes it so that the imported layout is live immediately.

![A screenshot show a new layout.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_configs_copy_features_artifacts_content_layout.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Quizzes are layout-based, so can be copied.

### Offline Configurations

The Copy Tools replaces the settings.

### Order Number Range Configurations

The Copy Tools replaces the settings.

### Product Class

The Copy Tools replaces the settings.

### Promotions

The Copy Tools creates promotions with new IDs.

### Reason Codes

The Copy Tools overwrites reason codes with the same ID. Otherwise, it create new ones.

### Return Policies

The Copy Tools overwrites return policies with the same ID. Otherwise, it creates new ones.

### Scheduled Uploads

Using the Copy Tools overwrites the scheduled uploads with the same ID. Otherwise, it creates a new one.

### Search Configs

The Copy Tools creates a search config, however, it is set to inactive. Manually configure it to make it active.

![A screenshot shows a copied search configuration.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_configs_copy_features_artifacts_search.png)

### Store Settings

The Copy Tools overwrites the store settings on import.