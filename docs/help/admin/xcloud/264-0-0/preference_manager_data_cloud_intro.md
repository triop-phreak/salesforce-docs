---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 255e2284aa86ebbd1d3204198995aa26d2350fa117eeeaf97d816a4c5df8e49b
title: Integrating Data 360 with Preference Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/preference_manager_data_cloud_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.preference_manager_data_cloud_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f6f42fb11565ded02e3777079f414e8374a36386593ffd9807ea78bdc3ccb00
description: Create, host, and validate consent preference forms using your unified customer data.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Integrating Data 360 with Preference Manager

Create, host, and validate consent preference forms using your unified customer data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic in <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)

Note

As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

To use Data 360 with Preference Manager, you configure your Salesforce org for Data 360 integration. Then create dynamic subscription consent templates and preference forms based on your unified data streams, and provide secure access to these forms via static web page hosting and access tokens.

- **[Set Up Data 360 for Preference Manager](https://help.salesforce.com/s/articleView?id=xcloud.pref_manager_data_cloud_setup.htm&release=264.0.0&type=5)**  
    Stream customer consent information from Data 360 to use in Preference Manager and to ingest customer consent information from preference forms into your Salesforce org.
- **[Create a Data 360 Subscription Consent Template and Preference Form](https://help.salesforce.com/s/articleView?id=xcloud.pref_manager_create_data_cloud_template.htm&release=264.0.0&type=5)**  
    Create a Data 360 consent template, activate the template, and use the consent template to create a preference form. Use the form to collect consent from users for email and SMS engagement channel types.
- **[Provide Access to Data 360 Preference Forms](https://help.salesforce.com/s/articleView?id=xcloud.provide_access_dc_pref_form.htm&release=264.0.0&type=5)**  
    Give customers access to your preference form by adding the domain where it’s hosted to the Cross-Origin Resource Sharing list. Publish the form, create tokens to give your users access to the form, and host your Data 360 preference form on a static web page.
- **[Generate Tokens for User Contact Points](https://help.salesforce.com/s/articleView?id=xcloud.pref_manager_data_cloud_generate_tokens.htm&release=264.0.0&type=5)**  
    To associate consent forms with individual users, generate access tokens from email or phone contact points. Access tokens are embedded in consent form URLs, allowing users to view their personalized forms without logging in.
- **[Validate Updates to a Data 360 Consent Preference Form](https://help.salesforce.com/s/articleView?id=xcloud.validate_dc_pref_form_updates.htm&release=264.0.0&type=5)**  
    Verify that changes a customer makes to a consent preference form are correctly reflected in Salesforce Data 360.