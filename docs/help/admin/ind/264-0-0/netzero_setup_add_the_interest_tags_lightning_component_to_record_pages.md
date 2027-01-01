---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01645648d6464544d1d72c6968d2b9e90ca877f9eecb9a32c8e43d93178d0a73
title: Add the Interest Tags Lightning Component to Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_add_the_interest_tags_lightning_component_to_record_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_add_the_interest_tags_lightning_component_to_record_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6d78687a791eb94525918c628de6c3172934f470f6a23865e30a3b03612b035
description: Add the Interest Tags lightning component to record pages so that your users can search for and assign interest tags to client records.
products:
  - Net Zero
release: "264"
---
# Add the Interest Tags Lightning Component to Record Pages

Add the Interest Tags lightning component to record pages so that your users can search for and assign interest tags to client records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Add the Interest Tags lightning component to each of these object record pages:

- Assessment Question
- Assessment Question Set
- Assessment Question Response
- Document Clause
- Document Clause Set

1. On the record page, click **Setup**, and then click **Edit Page**.
2. Drag interest tags from the Components panel to where you want them on the Lightning page canvas.
3. In the properties panel:
    1. Enter a title.
    2. To let users search for interest tags, select **Show Search**.
    3. Enter the number of tag categories to be shown. Users can expand the list to see more.
    4. Enter the number of interest tags to be shown. Users can expand the list to see more.
    5. Save your changes.
    6. Activate the page.
    7. Click **Assign as Org Default**, and then click **Next**.