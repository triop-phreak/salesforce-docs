---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b10e8270016c21430e1c965d566528643dff5b5b5d02d24863feeb41c751b6fe
title: What's Included in the GEM Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gem_whats_included_in_pkg.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gem_whats_included_in_pkg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b7b4bb5b54838593e0d7e8b4c1d91103a7a40116863d1c5c0fbecd3b2eb1e02
description: Learn which Apex classes, apps, custom fields,page layouts, permission sets, and tabs are included in the GEM package.
products:
  - Nonprofit
release: "264"
---
# What's Included in the GEM Package

Learn which Apex classes, apps, custom fields,page layouts, permission sets, and tabs are included in the GEM package.

The following items are installed in the GEM package. This list highlights the most notable items; it's not a comprehensive list of every component.

## Managed Packages

- Gift Entry Manager

## Apex Classes (TDTM classes only)

- AFFL\_SyncToNPSP\_TDTM
- NPSP\_Account\_TDTM
- REL\_SyncToNPSP\_TDTM
- TDTM\_Glue
- UTIL\_ManageRelatedNPSPRecords\_TDTM

## Apps

- Gift Entry Manager

## Custom Fields (not including fields on new objects)

- hed\_\_Affiliation\_\_c - gem\_\_Related\_Opportunity\_Contact\_Role\_\_c
- hed\_\_Relationship\_\_c - gem\_\_Related\_Opportunity\_Contact\_Role\_\_c
- npsp\_\_DataImport\_\_c - gem\_\_Do\_Not\_Automatically\_Create\_Payment\_\_c
- npsp\_\_DataImport\_\_c - gem\_\_Donation\_Acknowledgment\_Status\_\_c
- npsp\_\_DataImport\_\_c - gem\_\_Donation\_Honoree\_Contact\_\_c
- npsp\_\_DataImport\_\_c - gem\_\_Donation\_Honoree\_Name\_\_c
- npsp\_\_DataImport\_\_c - gem\_\_Donation\_Matching\_Gift\_\_c
- npsp\_\_DataImport\_\_c - gem\_\_Donation\_Matching\_Gift\_Account\_\_c
- npsp\_\_DataImport\_\_c - gem\_\_Donation\_Matching\_Gift\_Employer\_\_c
- npsp\_\_DataImport\_\_c - gem\_\_Donation\_Matching\_Gift\_Status\_\_c
- npsp\_\_DataImport\_\_c - gem\_\_Donation\_Notification\_Message\_\_c
- npsp\_\_DataImport\_\_c - gem\_\_Donation\_Notification\_Recipient\_Contact\_\_c
- npsp\_\_DataImport\_\_c - gem\_\_Donation\_Tribute\_Type\_\_c
- npsp\_\_DataImport\_\_c - gem\_\_Notification\_Recipient\_Name\_\_c
- npsp\_\_DataImport\_\_c - gem\_\_Post\_Process\_Object\_JSON\_\_c

## Page Layouts (not including layouts on new objects)

- Account - GEM Household Layout
- Account - GEM Organization Layout
- Contact - GEM Contact Layout
- NPSP Data Import - GEM Gift Layout
- Opportunity - GEM Gift Layout
- Opportunity - Single Gift Entry Customization
- Payment - Payment Layout

## Permission Sets

- Gift Entry

## Tabs

- Single Gift Entry

## More Information

GEM also installs EDA and NPSP, which include their own items. Download [EDA Data Dictionary](http://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/EDA_Objects_and_Fields.xlsx) and [NPSP Data Dictionary](http://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/NPSP_Public_Objects_and_Fields.xlsx) for more information.