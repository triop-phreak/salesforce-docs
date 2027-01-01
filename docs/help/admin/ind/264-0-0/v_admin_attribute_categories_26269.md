---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab93eaaad935312759db8cab339d4040b091d9af46792f29233b81ad09f3bb79
title: Attribute Categories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_attribute_categories_26269.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_attribute_categories_26269.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 350001972c6f8c741f46c7bb500cec1544f350887961b820d98a3b9633924538
description: Before you create attributes, you must create attribute categories to group those attributes. For example, profile attribute categories may include Family, Interests, Service Lines, or Noted Concern.
products:
  - Communications Cloud
  - Media Cloud
  - Energy Utilities
release: "264"
---
# Attribute Categories

Before you create attributes, you must create attribute categories to group those attributes. For example, profile attribute categories may include _Family_, _Interests_, _Service Lines_, or _Noted Concern_.

An attribute name must be unique in the attribute category. An attribute code must be unique across all attribute categories. Each attribute category has a specific user interface control. The display sequence controls how attributes appear in picklists. See Create New Profile Attribute Categories.

**Profile with Attributes**

![Preston Reed's profile lists Services, Interests, Segments, Purchase Criteria, Features, and Noted Concerns attribute categories.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_profileattributeswhole.jpg)

Attribute categories can be locked or unlocked. If an attribute category is unlocked, you can add new attributes directly to the profile. You can choose to prepopulate unlocked attribute categories with attributes. Because users can add their own attributes to unlocked categories, this step is optional. However, because users are unable to add attributes to locked categories, you _must_ prepopulate locked categories.

**Locked Attribute Category**

![The Purchase Criteria category has a padlock icon, which indicates that it's locked.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_profileattributes_locked.jpg)

**Unlocked Attribute Category**

![The Interests category isn't locked, and a Hiking attribute is being added.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_attributes_unlocked.png)

Using Vlocity Insurance and Vlocity Health, before creating health plans, add attribute categories. Use attribute categories and attributes for quick development of multiple plans with similar structures. Create product templates to reuse over multiple plans. Should your health plan wish to organize categories and attributes differently than presented in this example or in our provided template, you can determine your own categories and save those as a template for your organization.

**Attribute Categories and Attributes During Health Plan Creation**

![The category is Deductible and the attribute is Out of Network Individual.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/attributecategories.png)

**Attribute Categories and Attributes Displayed During Health Plan Selection**

![The category is Deductible and the attribute is Out of Network Individual.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/attributecategoriesattribute.png)

Attributes in filterable categories are shown as plan filters with a slider. This enables you to select the plan that meets particular coverage requirements.

![The category is Deductible and the attribute is Out of Network Individual.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/attributecategoriesfilterable.png)