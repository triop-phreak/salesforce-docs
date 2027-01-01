---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fef8099c3bfa05330ddbd0cf40a28b4dc9dc75aa6a1e7002c0b2ab86e392b76c
title: Examples of Customizing Reference Advertising Sales Management Decision Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_customization_decision_table_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_decision_table_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad13eeac39999ae12d0a8d520afa28dd84293851664ea0e3d20f74c326cdf140
description: The reference decision tables provided with Advertising Sales Management come with a set of rules that control the configuration of ad placements in media plans. You can extend the default rules or add new rules based on your company's requirements.
products:
  - Media
release: "264"
---
# Examples of Customizing Reference Advertising Sales Management Decision Tables

The reference decision tables provided with Advertising Sales Management come with a set of rules that control the configuration of ad placements in media plans. You can extend the default rules or add new rules based on your company's requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Growth or Media Cloud - Advanced</td></tr></tbody></table>

## Add Rules to Display Quick Actions and Line Item Configuration Panel Tabs for a Product Classification

The ad sales admin at Gotham Media has created a product classification for Video type of ad products and the admin wants to ensure that the media planners and sales reps can view the quick actions and Line Item Configuration panel tabs that are available for the ad placements created using the Video product classification. Here are the rows that the admin has added to the ASM Draft Grid Rules decision tables for the ad placements created using the Video product classification:

     
| Product Family | DeRived Line Item Tag | Quote Line Item Action Type | product Classification | Applicable Actions | Applicable Tabs |
| --- | --- | --- | --- | --- | --- |
| Digital | Static Simple Product | ALL | Video | edit, delete | lineitemdetails, attributes, delivery, creatives, targeting |
| Digital | Static Child Simple Product | ALL | Video | edit | lineitemdetails, attributes, delivery, creatives, targeting |
| Digital | Static Grandchild Simple Product | ALL | Video | edit | lineitemdetails, attributes, delivery, creatives, targeting |
| Digital | Configurable Simple Product | ALL | Video | edit, delete | lineitemdetails, attributes, delivery, creatives, targeting |
| Digital | Configurable Child Simple Product | ALL | Video | edit | lineitemdetails, attributes, delivery, creatives, targeting |
| Digital | Configurable Grandchild Simple Product | ALL | Video | edit | lineitemdetails, attributes, delivery, creatives, targeting |

## Update Default Rules to Add Required Fields in the Line Item Tab of the Line Item Configuration Panel

At Gotham Media, media planners and sales reps must add a comment in the Justification custom field whenever they add ad placements in media plans. The Justification custom field helps media planners and sales reps note the reason why an ad placement is added to a media plan. Here's how the admin has updated the existing rules in the ASM Draft Amend FieldConfig Rules decision table to ensure that media planners and sales reps require to add a value for the Justification field for simple and bundled products:

     
| Product Family | Derived Line Item Tag | Quote Line Item Action Type | Product Classification | Configuration Key | Updated Required Fields |
| --- | --- | --- | --- | --- | --- |
| ALL | Static Simple Product | ALL | ALL | sidepanel-lineitemdetails | QuoteLineItem.Justification\_\_c |
| ALL | Static Bundled Product | ALL | ALL | sidepanel-lineitemdetails | QuoteLineItem.Justification\_\_c |
| ALL | Configurable Simple Product | ALL | ALL | sidepanel-lineitemdetails | QuoteLineItem.Justification\_\_c |
| ALL | Configurable Bundled Product | ALL | ALL | sidepanel-lineitemdetails | QuoteLineItem.Justification\_\_c |