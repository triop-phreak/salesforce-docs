---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 926ab4992560b8ad60544c85d5795376511401aa1823a9b89321ad3190d2ac55
title: Add a Single-Payment Donation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_add_a_single-payment_donation.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_add_a_single-payment_donation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aed64685918b016f69b5ccabebbffe94f949206b899ddd86b50a12c9838f278f
description: Enter one-off donations for individuals or organizations into NPSP.
products:
  - Nonprofit
release: "264"
---
# Add a Single-Payment Donation

Enter one-off donations for individuals or organizations into NPSP.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_tip.png)

Tip See [Manage Donations in Salesforce](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_donations_in_salesforce.htm&release=264.0.0&type=5 "Learn fundamentals of gift entry and donor management in the Nonprofit Success Pack.") if you're just starting out and need more info about how Opportunities and donations work in Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note This article describes the process of manually recording a donation in NPSP, which is typically done when you receive a check or cash donation. This article doesn't cover payment processing. For information on an end-to-end online fundraising solution which includes payment processing, see the [Elevate](https://help.salesforce.com/s/articleview?id=sfdo.el_welcome_to_elevate.htm) product documentation.

- **[Individual Donations versus Organizational Donations](https://help.salesforce.com/s/articleView?id=sfdo.npsp_add_a_single-payment_donation.htm&release=264.0.0&type=5)**  
    Nonprofit Success Pack lets you enter donations from individuals, as well as donations from companies or organizations.
- **[Add a Single-Payment Donation for an Individual](https://help.salesforce.com/s/articleView?id=sfdo.npsp_add_a_single-payment_donation.htm&release=264.0.0&type=5)**  
    Start from a contact record to create a simple donation record for an individual gift. The New Donation button helps you create a new opportunity.
- **[Add a Single-Payment Donation for an Organization](https://help.salesforce.com/s/articleView?id=sfdo.npsp_add_a_single-payment_donation.htm&release=264.0.0&type=5)**  
    Start from an account record to track a simple gift made by a company, foundation, or other organization. The New Donation button helps you create an opportunity.

## Individual Donations versus Organizational Donations

Nonprofit Success Pack lets you enter donations from individuals, as well as donations from companies or organizations.

You enter donations from individuals on the **Contact** record, and donations from organizations on the **Account** record.

## Add a Single-Payment Donation for an Individual

Start from a contact record to create a simple donation record for an individual gift. The New Donation button helps you create a new opportunity.

1. Search for the Contact associated with the donation.
2. Click **New Donation**. This will create an Opportunity with the Donation record type. This is typically the best record type for one-time, received gifts. If you don't see this button on your record, see [Add or Edit a New Opportunity Button on Contacts](https://help.salesforce.com/s/articleView?id=sfdo.npsp_required_config.htm&release=264.0.0&type=5 "If you installed Nonprofit Success Pack (NPSP) from the installer, perform these configuration steps to make NPSP function as intended.").
    
    ![Contact record with the New Donation button highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/single-payment_donation_newdon.png)
3. Fill in the donation fields.
    
    - **Close Date**: The date you expect to receive the funds. The default is today's date.
    - **Stage**: In the sales world, opportunities are “closed,” so we're also using that lingo for our donation. The default "Closed Won" stage has internal meaning to Salesforce overall because it triggers rollups. You can change to different default Stage if you prefer.
    - **Amount**: This should be the Amount that your donor will be credited for the gift.
    - **Primary Campaign Source**: Donations are typically attached to Campaigns. Select an existing Active Campaign or select **\+ New Campaigns** to create a new one.
    - **Opportunity Name** (not shown): If you have NPSP Opportunity Naming enabled, when you save the record it will be updated to the value as you've defined there.
    
    ![New Donation modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/single-payment_donation_create.png)
4. **Save** the record. Salesforce creates a Payment record for the new donation, and that Payment appears in the Payments related list of the Opportunity record you just created. You can see the Donation (Opportunity) you just created if you look at the Opportunity related list on the Contact record.
5. Edit this Opportunity to fill in additional fields.
    
    ![Opportunities related list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/single-payment_donation_edit.png)

## Add a Single-Payment Donation for an Organization

Start from an account record to track a simple gift made by a company, foundation, or other organization. The New Donation button helps you create an opportunity.

1. Search for or create the Organization Account record associated with the donation.
2. On the Account record, click **New Donation**.
    
    ![Account record with the New Donation button highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/single-payment_org_newdon.png)
3. Fill in the donation fields:
    
    - **Close Date**: The date you expect to receive the funds. The default is today's date.
    - **Stage**: Defaults to Closed Won.
    - **Amount**: This should be the Amount that the donor will be credited for the gift.
    - **Primary Campaign Source**: Donations are typically attached to Campaigns. Select an existing Active Campaign or select **\+ New Campaigns** to create a new one.
    
    Your administrator may have created other required fields for your organization, so you may need to fill those in too.
    
    ![New Donation modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/single-payment_donation_newopp.png)
4. Click **Save**.
    
    Salesforce creates a Payment record for the new donation, and that Payment appears in the Payments related list of the Opportunity record you just created.

**A bit about Household donations . . .**

The Nonprofit Success Pack also lets you enter donations from a Household (i.e. from the Household Account record), in the same way that you would enter a donation from an organization. When you do so, the Primary Contact for the Household receives the hard credit for the donation, with the rest of the members in the household receiving soft credits. You get the same result when you enter Household-wide donations as individual donations from the Household's Primary Contact—most organizations enter gifts this way.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note NPSP automatically sets the Primary Contact to the first Contact associated with the Household. If you want to change it, use **Manage Household** on the Household Account record.