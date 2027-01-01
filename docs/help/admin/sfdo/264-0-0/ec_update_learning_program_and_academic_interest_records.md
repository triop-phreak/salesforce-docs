---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1c9eb073c6e019ebacf8b45651b9b25f978b55d2faeff07b6de8589a037fdcf
title: Update Records for Opportunity Management Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_update_learning_program_and_academic_interest_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_update_learning_program_and_academic_interest_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f2c3c94184197aa29fe34b544dd0a3bdc304ee1c0780582c68cae185c51c710
description: "Add fields to the Learning Program record for the EDU Cloud: Create Opportunities from an Academic Interest flow. Also make sure that Academic Term records have a close date. The flow references Learning Program and Academic Term records to create an Opportunity record based on an academic interest."
products:
  - Education
release: "264"
---
# Update Records for Opportunity Management Flow

Add fields to the Learning Program record for the EDU Cloud: Create Opportunities from an Academic Interest flow. Also make sure that Academic Term records have a close date. The flow references Learning Program and Academic Term records to create an Opportunity record based on an academic interest.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To update page layouts and records: | Education Cloud Full Access |

1. Add these fields to the Learning Program page layout.
    
    See [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleview?id=platform.layouts_customize_ple.htm&type=5).
    
    - Create Opportunities
    - Group Opportunities
    - Product
2. Update the Learning Program record that you want to create opportunities for.
    - Select **Create Opportunities** to run the EDU Cloud: Generate Opportunities from an Academic Interest flow when a prospect selects this learning program in the Sign Up for Information form.
    - Select **Group Opportunities** to create a single opportunity for all learning programs that the prospect selects in the form.
    - Enter a product that's associated with the learning program. See [Products and Price Books](https://help.salesforce.com/s/articleView?id=sales.products_pricebooks.htm&language=en_US).
3. Make sure that your Academic Term records have a registration close date. The flow uses that date to populate the close date on the Opportunity record.