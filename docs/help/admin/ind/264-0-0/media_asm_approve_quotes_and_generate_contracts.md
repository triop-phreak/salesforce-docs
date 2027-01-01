---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fb5d65b9278abd8c04ffb26bbb41fea07c29b0faf06cb54a4ea935d9ec5d0a1
title: Approve Quotes and Generate Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_approve_quotes_and_generate_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_approve_quotes_and_generate_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72957bb27a59fdc8ad1165d6912af6e34f5adb85bc7ed5b86af580bf7aff8d30
description: When a media plan quote is submitted in Advertising Sales Management, it must be approved before you can submit the order.
products:
  - Media
release: "264"
---
# Approve Quotes and Generate Contracts

When a media plan quote is submitted in Advertising Sales Management, it must be approved before you can submit the order.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Before You Begin

Before you can approve a quote, you must first [Create and Submit a Media Plan for Approval](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_and_submit_a_media_plan_for_approval.htm&release=264.0.0&type=5 "Create a media plan to organize your ad sales process in Advertising Sales Management. Submit the media plan quote for approval before generating the order.").

1. Go to the quote that you want to generate a contract for.
2. On the Related tab, in the Approval History section, click **Approve**.
    
    If you don't see the Approval History section, edit the page and add the Approval History component to the Related tab.
3. Enter any comments, and then click **Approve**.
    
    The quote is moved to the Approved state. You might need to refresh your page to view the changed state.
4. Click **Create Insertion Document**.
    
    The Contract object is created and includes the contract line items. The quote moves to the Negotiating state, and you can select the contract template.
5. On the Contract page under Contract Documents, click **Generate**.
6. On the Contract Document Creation page, select a template from the dropdown menu.
7. After the template loads, click **Check In** to check in the document and return to the Contract page.
    
    The document is now ready to be sent to the customer to be digitally signed.
8. From the Details section on the Contract page, expand the menu and then click **Send for Esignature**.
9. Click **Add Recipients**, enter the name, email address, type, and signer role of the party who must sign the contract, and then click **Send**.
    
    The document is emailed for signature.

After the customer digitally signs the document, the quote moves to the Signed state, and the Create Insertion Order quick action becomes available on the quote page. Sometimes it takes a few minutes for the state to update.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note To amend the contract, you must create a new version of the contract document and make the necessary changes.