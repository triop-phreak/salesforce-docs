---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45ed158effd1a96a393aa1b765450d2c3e7c93e1d9106115020d598194d13f50
title: Clone an Enterprise Quote with a New or Existing Opportunity (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_clone_a_quote_with_a_new_or_existing_opportunity.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_clone_a_quote_with_a_new_or_existing_opportunity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 463e172794262f499cfaf06ac9d2d6d1e730966682eea0bc4851788ad96813e7
description: Associate a cloned quote with a specific opportunity during the cloning process. You don’t need to manually link quotes after they are created, which ensures your data is organized for upsells or separate sales motions.
products:
  - Communications
release: "264"
---
# Clone an Enterprise Quote with a New or Existing Opportunity (Managed Package)

Associate a cloned quote with a specific opportunity during the cloning process. You don’t need to manually link quotes after they are created, which ensures your data is organized for upsells or separate sales motions.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

When you clone a quote, the system defaults to the original opportunity. To keep the quote linked to the same opportunity, close the selection window or save without making a change.

## Clone Quote with an Existing Opportunity

Clone an enterprise sales quote using an opportunity that exists under the same account.

1. Select the quote you want to clone.
2. Click **Clone Quote**.
3. In the modal, make sure **Add to an existing opportunity** is selected; this is the default setting.
    
    ![Clone Quote with Exisitng Opportunity](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/esm_clonewithsameOpp.png)
4. Select the target opportunity from the Opportunity Name dropdown list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note The search displays only open opportunities linked to the same account as the original quote.
5. Save your changes.
    
    The new quote is created and automatically associated with the opportunity you selected.

## Clone Quote with a New Opportunity

Clone an enterprise sales quote and create an opportunity for it.

1. Select the quote you want to clone.
2. Click **Clone Quote**.
    
    A modal window appears.
3. Under Opportunity Action, select **Create opportunity**.
    
    ![Clone Quote with New Opportunity](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/esm_clonewithnewOpp.png)
4. Enter details in these required Opportunity fields, such as Opportunity Name, Close Date, and Opportunity Stage.
5. Save your changes.
    
    The new quote is created and linked to your new opportunity.