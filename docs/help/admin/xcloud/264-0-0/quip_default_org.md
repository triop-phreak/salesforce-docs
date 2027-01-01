---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59c34e8dbd35512adefeb4922d59afa365ea8197633135fadbed6f377a12233b
title: Mark a Salesforce Org as the Default
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_default_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_default_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 021f228ca74f91e7d8e2ef07edf502f15d0031ee06492dd40da7b178a80d9f5d
description: To redirect users to a specific Salesforce login page when they log in to their Quip site, mark the Salesforce org as the default. Then the Salesforce Single Sign On (SSO) users can automatically connect the default Salesforce org to Quip.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Mark a Salesforce Org as the Default

To redirect users to a specific Salesforce login page when they log in to their Quip site, mark the Salesforce org as the default. Then the Salesforce Single Sign On (SSO) users can automatically connect the default Salesforce org to Quip.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

Save your users clicks and streamline adding Salesforce data to Quip by marking a Salesforce org as the default in the Quip Admin Console. SSO users from the default org can automatically connect to their org when they insert a Salesforce live app in a Quip document without more logins.

Choosing a default org also recommends that org to users when they connect an org to use Salesforce integrations in Quip. For example, Acme marks acme.salesforce.com as their default Salesforce org and Acme’s Quip site is acme.quip.com. So when a user logs in to acme.quip.com, they automatically get routed to log in to their acme.salesforce.com login.

Only a Quip and Salesforce admin can mark a Salesforce org as a default.

1. Go to [https://admin.quip.com](https://admin.quip.com).
2. Log in using your Quip admin email and password.
3. From Settings, select **Salesforce**.
4. To mark the first Salesforce org that you add to your allowlist as the default, click **Add Salesforce Org**, and select **Mark as the default Salesforce org**.
5. To mark an existing allowlist org as the default, select **Mark as Default Org** from the org’s dropdown.
    
    ![Connected Salesforce Orgs section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_multi-org_settings.png)