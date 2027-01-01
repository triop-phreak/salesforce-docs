---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6883bf769b52115fb928edca2eebdd8abb5969f40da61a28ba1b4384bdeefdc1
title: Allow Experience Cloud Site Users to Access to Document Checklist Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_dci_community_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_dci_community_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffe73d62e06665c7c94a38fdc106973c27a4b70ccbec40920e98bf78fe2c4c05
description: Empower your customers by providing them access to document checklist items through Experience Cloud sites.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Allow Experience Cloud Site Users to Access to Document Checklist Items

Empower your customers by providing them access to document checklist items through Experience Cloud sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Insurance, Manufacturing Cloud, Media Cloud, Net Zero Cloud, Nonprofit Cloud, Public Sector Solutions, and Rebate Management</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_management-264-0-0-production-enus/cedbf09a-54b0-4c5f-8a19-9b80ecc15a7d/images/icon_note.png)

Note Make sure that Experience Cloud is enabled for your org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_management-264-0-0-production-enus/cedbf09a-54b0-4c5f-8a19-9b80ecc15a7d/images/icon_note.png)

Note Experience Cloud isn’t available for Professional Edition.

## Create a Customer Community User Profile

Clone a customer community profile to create one that provides access to document checklist items.

1. From Setup, in the Quick Find box, enter Profiles, then select **Profiles**.
2. On the Profiles page, click **Clone** next to the Customer Community Login User, Customer Community Plus Login User, Customer Community Plus User, or Customer Community User profile.
3. Enter a name for the cloned profile and save.
4. On the Profile Edit page, click **Edit**.
5. Under Standard Object Permissions, enable read access for Document Checklist Items and click **Save**.

## Assign the Profile to Site Members

Assign the customer community profile with read access to document checklist items to the Experience Cloud site where your customers upload associated files.

Make sure that you have a site created for your org.

1. From Setup, in the Quick Find box, enter Digital Experiences, then select **All Sites**.
2. Click **Workspaces** for the site that you want to assign the profile to.
3. Click **Administration**.
4. Click **Members** in the left pane.
5. Under Select Profiles, select **Customer** from the Search drop-down list.
6. Add your customer community profile with document checklist item access to the Selected Profiles list.

Assign the profile you added to Selected Profiles to site users who need access to document checklist items.

#### See Also

- [Set Up and Configure Your Org for Experience Cloud Sites](https://help.salesforce.com/articleView?id=networks_setup_maintain_communities.htm&language=en_US)