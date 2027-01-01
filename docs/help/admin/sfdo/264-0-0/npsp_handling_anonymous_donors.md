---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f20185f14764db2a006c9eefcc24185b9401b1f9fb89fb8e461b4cc19e43a99
title: Handling Anonymous Donors With Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_handling_anonymous_donors.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_handling_anonymous_donors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 397296a9d578aa458e4938b51368f08cfcc50048ec47eec2f3bc4c1c2cc25fe5
description: Do you have donors who have asked that a particular gift or all gifts from them remain anonymous? Most nonprofits get this request from time to time, but how this is managed in their database varies greatly. The great thing with Salesforce is you have options to how you ensure the donor's request for anonymity is recognized while maintaining key data for your reporting and record keeping needs.
products:
  - Nonprofit
release: "264"
---
# Handling Anonymous Donors With Salesforce

Do you have donors who have asked that a particular gift or all gifts from them remain anonymous? Most nonprofits get this request from time to time, but how this is managed in their database varies greatly. The great thing with Salesforce is you have options to how you ensure the donor's request for anonymity is recognized while maintaining key data for your reporting and record keeping needs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Special thanks to Paige Van Riper, Director of Services at [Cloud for Good](https://cloud4good.com/).

- **[Donation Level Anonymity](https://help.salesforce.com/s/articleView?id=sfdo.npsp_handling_anonymous_donors.htm&release=264.0.0&type=5)**  
    Some donors just wish to have the occasional gift be anonymous for recognition purposes.
- **[Donor Level Anonymity](https://help.salesforce.com/s/articleView?id=sfdo.npsp_handling_anonymous_donors.htm&release=264.0.0&type=5)**  
    If the donor wishes to always be anonymous there are several ways you can structure that in Salesforce depending on the level of anonymity that is needed.
- **[Invisible Donors](https://help.salesforce.com/s/articleView?id=sfdo.npsp_handling_anonymous_donors.htm&release=264.0.0&type=5)**  
    In the circumstance that the anonymous donor should not be visible to all users, things get more complicated.

## Donation Level Anonymity

Some donors just wish to have the occasional gift be anonymous for recognition purposes.

In this instance, I recommend creating a custom checkbox field on the Opportunity object and checking that box for those gifts the donor has requested be anonymous. When it comes time to pull lists for your annual report, website, newsletter, donor wall or other form of recognition, make sure you include a filter to exclude those gifts.

## Donor Level Anonymity

If the donor wishes to always be anonymous there are several ways you can structure that in Salesforce depending on the level of anonymity that is needed.

If it is okay for your staff users to know who the donor is and you simply need to ensure that their gifts are not publicly recognized, you can create a custom field on the Account and Contact objects such as a checkbox called Anonymous and in the help text clarify that checking the box means the donor wishes for all of their gifts to remain anonymous. You would then make sure that any time you run lists or reports for recognition purposes you exclude these folks or, if you include anonymous gifts in your recognition lists, make sure the name is Anonymous on those.

If you have a combination of anonymous donors and anonymous gifts you could create a workflow rule that would automatically check the Anonymous box on the opportunity if the Anonymous box was checked on the Account. If the anonymity is indicated at the Contact level and not the Account level you’d need to create a [trigger](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_qs_HelloWorld.htm) to automatically check the box on all Opportunities from that Contact.

You could also add a custom text field on Opportunities for recognition name. You could either manually complete that with the name the donor wishes to have used for recognition or you could create a workflow rule that fills that text field with Anonymous if the Anonymous checkbox is checked or the account name from the Opportunity if it is not marked anonymous.

## Invisible Donors

In the circumstance that the anonymous donor should not be visible to all users, things get more complicated.

With profiles and field level security, you could prevent most users from being able to see a certain field. You wouldn’t want to do this with the standard name fields as obviously your users need to be able to see most donors’ names. What you could do is create a custom field on the Contact (and Account if needed) object for the person’s real name and limit access to this field to only those who should see it. Then you could assign a pseudonym to be used in the standard name fields – you’ll want to have a protocol for how those pseudonyms are created such as Anonymous DonorI, Anonymous DonorII, Anonymous DonorIII, etc.

Another approach would be to hide all donation data for anonymous donations from all but a select group of users. To do that you would need to change the Organization Wide Default share settings to Private for Opportunities. Then you can create a sharing rule that shares all donations which are not marked Anonymous will all users. Then create another sharing rule that shares anonymous donations with the select group of users you wish to have access. Keep in mind when users who do not have access to anonymous donations run a report, it will not include anonymous donations in the totals. If your organization shows giving roll-up summaries on the Contact, you may need to adjust the visibility on those fields as well.