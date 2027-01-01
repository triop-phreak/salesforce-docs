---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64b04091a90b45d3847bdaaf91f5a3cf8802df422cc3236de8665a679d6f537b
title: Migrate Your Sandbox Templates to Production
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_migrate_templates_to_production.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_migrate_templates_to_production.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d89c4fd26dba67588c71b0afac3bb3a0b2f3ef97667950a285cbd1e38bfd6ef1
description: After you finish testing your templates in sandbox and get feedback from your pilot users, update your templates to work in your Salesforce production org.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Migrate Your Sandbox Templates to Production

After you finish testing your templates in sandbox and get feedback from your pilot users, update your templates to work in your Salesforce production org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/images/icon_important.png)

Important Mail merge syntax can be different in your sandbox and production orgs. Check your available fields in both to make sure that they line up and change as necessary.

1. To move your sandbox templates to a new Production Templates folder in Quip, navigate to you sandbox templates folder, click **Folder**, then **Copy Folder**.
2. Create a folder called Production Templates. By default, the folder is added to your Private folder.
3. Redirect your Salesforce data from your Salesforce sandbox org to your production org.
4. Open the template.
5. To update the template for the Salesforce Record live app:
    1. Click **Salesforce Record**, and then **Configure Template Record**.
    2. Click the **Salesforce Org dropdown**.
    3. Change it from your sandbox org to a production Salesforce org.
6. To update the template for the Salesforce List live app:
    1. Click **Salesforce List**, and then **Configure Template Related List**.
    2. Click the **Salesforce Org dropdown**.
    3. Change it from your sandbox org to a production Salesforce org.
7. To update the template for a non-templated list view:
    1. You must reselect a list view from your production Salesforce org, because the live app is pointing to a specific list view in your sandbox org.
    2. Under Salesforce List, click Select **Different List View**.
    3. Select a list view.
    4. Click the **Salesforce Org dropdown**.
    5. Change it from your sandbox org to a production Salesforce org.
8. To update the template for a Salesforce report or Salesforce Template Data Mention, you must delete the Salesforce report or the Salesforce Template Data Mention, and reselect them from your Salesforce production org. You can't update them directly, because reports and Salesforce Template Data Mention point directly to your sandbox,