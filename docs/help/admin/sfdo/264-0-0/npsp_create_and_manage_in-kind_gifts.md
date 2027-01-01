---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f461ccc85fe3a4c98d8f739107b1ee27d2bcd7d89de82517688444ca57dc3558
title: Create and Manage In-Kind Gifts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_create_and_manage_in-kind_gifts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_and_manage_in-kind_gifts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 973361e63cdfd609f132185c8717c4b10dcbb7eef491b5bbe839d80c47f901e7
description: An In-Kind Gift is a donation of goods or services, rather than a cash donation, to a nonprofit organization. Learn how to manage these kinds of gifts with Nonprofit Success Pack.
products:
  - Nonprofit
release: "264"
---
# Create and Manage In-Kind Gifts

An In-Kind Gift is a donation of goods or services, rather than a cash donation, to a nonprofit organization. Learn how to manage these kinds of gifts with Nonprofit Success Pack.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note **Administrators**: If this feature isn't configured in your org, or something seems to be missing, see the [Feature Configuration Overview](https://help.salesforce.com/s/articleview?id=sfdo.npsp_feat_config_overview.htm) for a list of major features in NPSP and how to configure them.

- **[Overview](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_and_manage_in-kind_gifts.htm&release=264.0.0&type=5)**  
    An In-Kind Gift is a donation of goods or services, rather than a cash donation, to a nonprofit organization. Examples of In-Kind Gifts include computers, food, clothing, equipment or professional expertise. In Salesforce, In-Kind Gifts should be kept separate from cash donations, as the value of the gift is not reported in the same manner as cash contributions.
- **[Create In-Kind Gifts](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_and_manage_in-kind_gifts.htm&release=264.0.0&type=5)**  
    Create in-kind gift records with details such as contact or account, close date, in-kind gift type, and fair market value.

## Overview

An In-Kind Gift is a donation of goods or services, rather than a cash donation, to a nonprofit organization. Examples of In-Kind Gifts include computers, food, clothing, equipment or professional expertise. In Salesforce, In-Kind Gifts should be kept separate from cash donations, as the value of the gift is not reported in the same manner as cash contributions.

Before you even think about Salesforce, you should understand how your organization views and uses In-Kind Gifts. Do you consider In-Kind Gifts a component of your development program? Do you want to honor the donor's gift in your annual report at the same level as a cash donation? Do you need to track the gift item itself, such as donations of computer equipment that your organization refurbishes and donates to clients?

The answers to these questions will guide you in configuring your setup in Salesforce. Make sure you understand how your organization wants to treat In-Kind Gifts before you start configuring your solution.

Also, when it comes to In-Kind Gifts, it's important to distinguish between a thank-you and a receipt. Check the applicable laws for your country or municipality to be sure you're in compliance with how non-monetary gifts should be recorded and acknowledged.

## Create In-Kind Gifts

Create in-kind gift records with details such as contact or account, close date, in-kind gift type, and fair market value.

1. Search for the Contact or Account for this gift.
2. On a Contact, click **New In-Kind Gift**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note Depending on how your org is set up, you may need to click the More Actions drop-down (![Show more actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/show_more_actions_icon.png)) to find the New In-Kind Gift action.
    
    ![New In-Kind Gift button on the Contact header](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/create_inkind_gift.png)
    
    On an Account, click **New** in the Opportunity related list, and select the In-Kind Gift record type.
3. Fill in the information as needed.
    
    - **Close Date**: The date that you received the gift.
    - **In-Kind Type**: Select **Goods** or **Services**.
    - **Stage**: Indicate whether the gift has been Received, Not Yet Received, or Prospecting (the organization is attempting to collect the goods or services). You can also indicate Withdrawn if the donor has decided not to donate the gift after all.
    - **In-Kind Donor Declared Value**: If the Fair Market Value was dictated by the donor, check this box. If unchecked, it's assumed the organization will enter the Fair Market Value based on their own research.
    - **Fair Market Value**: The value of the In-Kind Gift if it were sold by the organization, or it's the fair market value of the service provided by the donor to your organization at the time of donation.
    - **In-Kind Description**: Enter a description of the gift. You can also insert pictures or links.
        
        ![In-Kind Gift entry form](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/in-kind_gifts_ikinfo.png)
4. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Thanks to Laura Maker from [Cloud for Good](https://cloud4good.com/) for her contributions to this article.