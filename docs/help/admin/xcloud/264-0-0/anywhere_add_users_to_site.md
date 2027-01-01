---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55a71f55d89bcfdfbee9cbe8fabc6b662ecac50f16de7fc3ea6da60d7ffd2b06
title: Add Users to Your Quip Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/anywhere_add_users_to_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.anywhere_add_users_to_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a19a6e3f2b0704b2b62943a7b57b96be232764cd319bcd0935b7603943cfd2e
description: To give your users access to your Quip site, add them manually, upload a CSV, or automatically grant access to all users from a Salesforce org.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Add Users to Your Quip Site

To give your users access to your Quip site, add them manually, upload a CSV, or automatically grant access to all users from a Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong>, <strong>Developer</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Salesforce permissions don’t affect which users can access your Quip site, only which users can use Quip Advanced features in Lightning Experience.

1. Go to [https://admin.quip.com](https://admin.quip.com).
2. Log in using your Quip admin email and password.
3. Click **Site Members**, and then **Provision Members**.
    
    ![Provision New Members modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/anywhere_add_users.png)
4. To add a small number of users to your site, enter the users’ names and emails in the text box.
5. To add a large number of users to your site, upload a CSV with name and email pairs.
6. To let anyone from a Salesforce org automatically connect to your site, select **Provision everyone from a Salesforce org**, and log in to the Salesforce org.
7. Click **Continue**.
8. Choose whether you want to send your users a welcome email, onboarding emails, and email digests. You can customize the welcome email to help your users get up and running.

After you add users to your Quip site, they can be @mentioned in documents and messages before they even log in for the first time.