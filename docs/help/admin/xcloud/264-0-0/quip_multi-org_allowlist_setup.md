---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fbbc000276bf9368d334d0f923665163b6b604d392f5547ec1f8f8d5d92518b
title: Create a Salesforce Org Allowlist for Your Quip Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_multi-org_allowlist_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_multi-org_allowlist_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f018544c4e2d137589440a8404cec4386db4b8b4fa818397db4b92cd736ecb9
description: To manage access to Salesforce data in Quip, add Salesforce orgs to an allowlist or disallow orgs that you don’t want your users to access.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Create a Salesforce Org Allowlist for Your Quip Site

To manage access to Salesforce data in Quip, add Salesforce orgs to an allowlist or disallow orgs that you don’t want your users to access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

Only a Quip site and Salesforce admin can access the Quip Admin Console and add new Salesforce orgs to the allowlist. After you turn on the allowlist, users can connect only to orgs on that list.

1. Go to [https://admin.quip.com](https://admin.quip.com).
2. Log in using your Quip admin email and password.
3. From Settings, select **Salesforce**.
4. To use allowlists to control which Salesforce orgs can connect to your Quip site, select **Control Access to Your Salesforce Orgs**.
    
    ![Connected Salesforce Orgs section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_multi-org_settings.png)
5. To add a Salesforce org to the allowlist, click **Add Salesforce Org**. To add a Salesforce sandbox, click the **Add Salesforce Org** dropdown and select **Add Salesforce Sandbox**.
6. Log in using your Salesforce credentials and click **Add Salesforce Org**.
7. To disallow a connected org, click ![dropdown icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/action_list_item_dropdown.png) next to the org that you want to manage access to. You can readd a disallowed org to your allowlist later.
    1. To see which users are connected to an org in a CSV before disallowing it, select **See Connected Users**. For orgs with more than 3,000 users, check the email associated with your account to see the user CSV.
    2. Select **Remove Org**. After you remove an org from the allowlist, users can no longer access or see that Salesforce data in Quip. [Tell Me More](https://help.salesforce.com/s/articleView?id=xcloud.quip_disallow_org_considerations.htm&release=264.0.0&type=5 "Before you remove Salesforce orgs from your Quip allowlist, keep in mind these considerations. You can add a removed org to your allowlist again later.")
8. To make an org the default when a user connects a Salesforce org to Quip, select **Mark as Default Org** from the org’s dropdown.

After the allowlist is turned on, only a Quip site and Salesforce admin can connect new orgs. Salesforce data embedded in live apps and live reports, and Salesforce integrations like Log a Call and recording linking, aren’t available for disallowed orgs.