---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08846eb091017169b21b033f960efbcb7ee894a9a864535c2fb46cfbb0a8eb9b
title: Permissions for the Analytics Embedded App License
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_b2bma_perms_aea.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_b2bma_perms_aea.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca3522069b1981fdc3a072053f98923c289c4cfdfff1888de312d81c02cb0f8d
description: The app version that you use determines which permissions are available. After you determine which Salesforce permission set license you have, assign the other permission sets and system permissions to different types of users.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Permissions for the Analytics Embedded App License

The app version that you use determines which permissions are available. After you determine which Salesforce permission set license you have, assign the other permission sets and system permissions to different types of users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Plus</strong>, <strong>Advanced</strong>, and <strong>Premium</strong> Editions</span> with Salesforce <strong>Enterprise</strong> Edition or higher</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Available for an extra cost in legacy Account Engagement <strong>Pro</strong> and <strong>Ultimate</strong> Editions</span> with Salesforce <strong>Enterprise</strong> Edition or higher</td></tr></tbody></table>

To find out which license you’re using, head over to Salesforce Setup. Open Company Information, and look for the Permission Set License field. To find your connector version, open Account Engagement Settings. Under Account Information, find the Salesforce Connector Version field.This information can help you determine which permissions your B2B Marketing Analytics users need.

If you have the Analytics Embedded Apps permission set license, refer to the following list of permissions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note System labels have been updated to reflect branding changes. Some older labels continue to include Pardot, Analytics, or Tableau CRM.

## Connector User, Integration User, and Manage Analytics Users

Permission Set Licenses

- Analytics Embedded App
- CRM User OR Sales User OR Service User

Permission Sets

- Pardot Connector User (for v1 connector) OR Pardot Integration User (for v2 connector)
- CRM User OR Sales Cloud User OR Service Cloud User
- Manage Templated Analytics Apps (custom) or Manage Templated CRM Analytics Apps (custom)

System Permissions

Make sure that the permission set you create to manage templated apps includes these system permissions.

- Create and Edit CRM Analytics Dashboard
- Create B2B Marketing Analytics Apps
- Download CRM Analytics Data
- Edit CRM Analytics Dataflows
- Edit Dataset Recipes
- Manage CRM Analytics Templated Apps
- Upload External Data to CRM Analytics
- Use CRM Analytics
- Use CRM Analytics Templated Apps

## Use Analytics Salesforce User

Permission Set Licenses

- Analytics Embedded App
- CRM User OR Sales User OR Service User

Permission Sets

- Pardot Connector User (for v1 connector) OR Pardot Integration User (for v2 connector)
- CRM User OR Sales Cloud User OR Service Cloud User
- Use Templated Analytics Apps (custom) OR Manage Templated CRM Analytics Apps (custom)

System Permissions

Make sure that the permission set you create to use templated apps includes these system permissions.

- Create B2B Marketing Analytics Apps
- Use CRM Analytics
- Use CRM Analytics Templated Apps