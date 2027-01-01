---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2654e207eab880a976629f7052004dea7de334763f5d171905796119b7583492
title: Configure Navigation to Individual and Group Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_redirect_nav_to_client_hh_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_redirect_nav_to_client_hh_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b478b1e06f519266de8f81910cfd247cf7b771bc6b9f5f13cf7159bc75b3bce
description: Standard URLs that point to account and contact detail pages require a different navigation path for an individual’s information. When users interact with detail page links, you want them to navigate to an individual or group profile, not the individual’s account or contact record. You can configure overrides to redirect these URLs.
products:
  - Financial Services
release: "264"
---
# Configure Navigation to Individual and Group Profiles

Standard URLs that point to account and contact detail pages require a different navigation path for an individual’s information. When users interact with detail page links, you want them to navigate to an individual or group profile, not the individual’s account or contact record. You can configure overrides to redirect these URLs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, open **Object Manager**, open **Contact**, and click **Buttons, Links, and Actions**.
2. Next to View, select **Edit**.
3. Under Salesforce Classic Override, select **Visualforce Page**, and then select **ContactDetailRedirect** from the dropdown.
4. Save your changes.