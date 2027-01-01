---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c38a1810b204476d8ed7564e4cc9d82822cfff8fdd1224b06917400212e4d010
title: Soft Credits Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_soft_credits_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_soft_credits_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6c6b147557f223792f0bf064c1bd3ded8651edc0eefb4235b44a043bf8945b5
description: Soft credits are a fundraising concept that represent recognition of credit for donations. Soft credits help you to better understand a donor's history and their level of influence.
products:
  - Nonprofit
release: "264"
---
# Soft Credits Overview

Soft credits are a fundraising concept that represent recognition of credit for donations. Soft credits help you to better understand a donor's history and their level of influence.

- **[What is a Soft Credit?](https://help.salesforce.com/s/articleView?id=sfdo.npsp_soft_credits_overview.htm&release=264.0.0&type=5)**  
    Soft credits are a fundraising concept that represent recognition of credit for donations. Soft credits help you to better understand a donor's history and their level of influence.
- **[Soft Credits and Opportunity Contact Roles](https://help.salesforce.com/s/articleView?id=sfdo.npsp_soft_credits_overview.htm&release=264.0.0&type=5)**  
    Most soft credits use an Opportunity Contact Role (OCR). OCRs connect a Contact to an Opportunity and define a role for each Contact.
- **[Types of Soft Credits](https://help.salesforce.com/s/articleView?id=sfdo.npsp_soft_credits_overview.htm&release=264.0.0&type=5)**  
    NPSP includes both automated and manual soft credits.
- **[Soft Credit Rollups](https://help.salesforce.com/s/articleView?id=sfdo.npsp_soft_credits_overview.htm&release=264.0.0&type=5)**  
    NPSP aggregates soft credit totals using rollup fields. You can find soft credit rollup fields in the Soft Credit Total section of a Contact record.
- **[A Word About the Nightly Batch](https://help.salesforce.com/s/articleView?id=sfdo.npsp_soft_credits_overview.htm&release=264.0.0&type=5)**  
    Nonprofit Success Pack calculates soft credit rollups in its nightly batch, so you won't see an immediate change to a Contact's soft credit rollup fields right after you assign them a soft credit Contact Role. If you want to see updates immediately, your administrator can manually recalculate rollups.

## What is a Soft Credit?

Soft credits are a fundraising concept that represent recognition of credit for donations. Soft credits help you to better understand a donor's history and their level of influence.

In Nonprofit Success Pack (NPSP), many soft credits are assigned automatically, and you can assign soft credits manually. NPSP summarizes soft credit history using roll up fields.

A common example of a soft credit is a matching gift: Jane Smith gives $100 to your organization, and her company matches the $100, resulting in a $200 donation. In NPSP, you track the first $100 as a hard credit (the actual money that came from Jane), and the matched $100 as a soft credit because Jane influenced, but didn't donate, the money.

Soft credits come in many types and apply to both people (Contacts) and organizations (Accounts).

## Soft Credits and Opportunity Contact Roles

Most soft credits use an Opportunity Contact Role (OCR). OCRs connect a Contact to an Opportunity and define a role for each Contact.

For example, Jane might be the Donor on an Opportunity, while John might be an Influencer. You track both Contacts, and their respective roles, with Opportunity Contact Roles because both people helped bring in the donation.

Nonprofit Success Pack comes with the following Opportunity Contact Roles out-of-the-box:

- Donor
- Household Member
- Soft Credit
- Matched Donor
- Honoree
- Notification Recipient
- Grant Manager
- Decision Maker
- Influencer
- Solicitor
- Workplace Giving
- Other

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note OCRs are completely customizable by your database administrator. The admin can edit the out-of-box roles, create new roles, and control which roles count as a soft credit. Learn more in [Configure Automated and Manual Soft Credits](https://help.salesforce.com/s/articleView?id=sfdo.npsp_config_soft_credits.htm&release=264.0.0&type=5 "Find out more about configuring automated and manual soft credits.").

Not all Opportunity Contact Roles count as soft credits.

**If your admin designates that an OCR should count as a soft credit, then any Contact assigned that OCR receives a soft credit**. Your administrator can help you understand which OCRs are configured to count as soft credits in your org.

So, how do you assign soft credits when entering gift information? Most of the time it happens automatically. Read on to learn more.

## Types of Soft Credits

NPSP includes both automated and manual soft credits.

### Automated Soft Credits

Automated soft credits are tracked in NPSP using Opportunity Contact Roles (OCRs) and include these types:

[Household Member Soft Credits](https://help.salesforce.com/s/articleView?id=sfdo.npsp_automated_soft_credits.htm&release=264.0.0&type=5 "Configure NPSP to create soft credits automatically.")

Everyone in a Household receives credit for a donation made by any other Household member. The donor receives a hard credit for the gift and everyone else receives the Household Member soft credit.

[Matching Gift Soft Credits](https://help.salesforce.com/s/articleView?id=sfdo.npsp_work_with_matching_gifts.htm&release=264.0.0&type=5 "Tracking Matching Gifts in Salesforce is a three-step process.")

Matching Gifts track a donation that a corporation made as a match for a donation from one of their employees. The employee gets automatically assigned a Matched Donor soft credit.

[Tribute Gift Soft Credits](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_tribute_opportunities_honor_and_memorial_donations.htm&release=264.0.0&type=5 "Nonprofit Success Pack enables you to capture important details about donations made in honor or in memory of someone. You can track who the donation was made in honor of, as well as who should be notified about the donation and how best to notify them.")

Tribute Gifts track donations given in honor of or in memory of someone. Depending on the type of Tribute Gift, NPSP assigns either the Honoree or Notification Recipient soft credit.

[Relationship Soft Credits](https://help.salesforce.com/s/articleView?id=sfdo.npsp_automated_soft_credits.htm&release=264.0.0&type=5 "Configure NPSP to create soft credits automatically.")

NPSP assigns soft credits to Contacts associated with Relationship records. For example, your organization wants to recognize gifts that board members help to bring in by assigning a soft credit each time donors with whom they have a Relationship record in NPSP make donations.

[Affiliation Soft Credits](https://help.salesforce.com/s/articleView?id=sfdo.npsp_automated_soft_credits.htm&release=264.0.0&type=5 "Configure NPSP to create soft credits automatically.")

NPSP assigns soft credits to Contacts for Organizational donations based on Affiliation records. For example, the members of a family foundation want to receive a soft credit for every donation made by their family foundation.

[Primary Contact Soft Credits on an Organizational Gift](https://help.salesforce.com/s/articleView?id=sfdo.npsp_automated_soft_credits.htm&release=264.0.0&type=5 "Configure NPSP to create soft credits automatically.")

NPSP assigns soft credits to Contacts that are the Primary Contact on Organizational gifts. For example, the owner of a small business wants to receive soft credit each time their company makes a donation.

### Manual Soft Credits

Create manual soft credits when you need to assign partial soft credits, assign soft credits to organizations, or for any special soft credit scenarios that arise.

[Manually Assigned Soft Credits](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_soft_credits.htm&release=264.0.0&type=5 "Use the Nonprofit Success Pack to manage full and partial soft credits.")

Create an Opportunity Contact Role manually to assign a single soft credit. This is useful for unique scenarios that aren't covered by automated soft credits.

[Partial Soft Credits](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_soft_credits.htm&release=264.0.0&type=5 "Use the Nonprofit Success Pack to manage full and partial soft credits.")

Create Partial Soft Credit records to assign portions of a soft credit to one or more Contacts. For example, let's say your board of directors assist with fundraising. If two board members work together to win a large contribution from a major donor, you could use Partial Soft Credits to assign 50% of the soft credit for the major gift to each board member.

[Account Soft Credits](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_soft_credits.htm&release=264.0.0&type=5 "Use the Nonprofit Success Pack to manage full and partial soft credits.")

Create Account Soft Credit records to assign soft credit to a company or organization. Sometimes one company might use another company to manage its corporate philanthropy and giving programs. For example, Universal Containers (UC) owns a philanthropic subsidiary company, called GivePlenty, that disburses corporate grants to nonprofits. When GivePlenty awards grants to nonprofit organizations, the check is written by GivePlenty, so they get the hard credit. In this scenario, you could assign Account Soft Credits to Universal Containers to recognize the involvement of the parent company.

Account Contact Soft Credit Rollups

Account Contact Soft Credit rollups aggregate all Household members' soft credits and roll them up to the Household. Your administrator can enable these rollups using Customizable Rollups. Learn more in [Manually Create Soft Credits](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_soft_credits.htm&release=264.0.0&type=5 "Use the Nonprofit Success Pack to manage full and partial soft credits.").

## Soft Credit Rollups

NPSP aggregates soft credit totals using rollup fields. You can find soft credit rollup fields in the Soft Credit Total section of a Contact record.

NPSP aggregates soft credit totals using rollup fields. There are many soft credit rollups for Contacts that come out-of-box in NPSP. If you're using Customizable Rollups, your administrator can add more soft credit rollups, including rollups that aggregate soft credits for all Contacts in a Household and roll them up to the Household Account. Learn more in [Customizable Rollups Overview](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customizable_rollups_overview.htm&release=264.0.0&type=5 "Rolling up donor data is an essential part of fundraising with the Nonprofit Success Pack. And, since every nonprofit is unique, it is especially important that you're able to roll up exactly the data you need, and to the right records.").

You can find soft credit rollup fields in the Soft Credit Total section of a Contact record.

![Soft credits on the Contact record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/soft_creds_oview_sctotals.png)

In NPSP, you can have multiple Opportunity Contact Roles (OCRs) and overlapping filter group criteria, which can cause inaccurate soft credit rollup values. To avoid issues with rollups:

- Use the same filter group across similar kinds of rollups.
- Avoid creating filter groups with overlapping filter rule criteria.
- Construct filter rules so that rollups include only the required records.

## A Word About the Nightly Batch

Nonprofit Success Pack calculates soft credit rollups in its nightly batch, so you won't see an immediate change to a Contact's soft credit rollup fields right after you assign them a soft credit Contact Role. If you want to see updates immediately, your administrator can manually recalculate rollups.

Learn more in [Manually Recalculate Rollups](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manually_recalculate_rollups.htm&release=264.0.0&type=5 "Rollups are calculated in batch jobs as part of the nightly build.").