---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcb52ffbd32a7e9428507894b906775269445629832bcf5739a0e226ebf04630
title: Clone Additional Recommender Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_clone_additional_recommender_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_clone_additional_recommender_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23b0ac5575d6025d06dc428181cc37ee01b3690607e291f4261d2c871273776c
description: Make a copy of the Education Cloud admissions flows that are used to connect recommenders to survey subjects and update admissions records with recommendation information before you use them, and then activate the flows.
products:
  - Education
release: "264"
---
# Clone Additional Recommender Flows

Make a copy of the Education Cloud admissions flows that are used to connect recommenders to survey subjects and update admissions records with recommendation information before you use them, and then activate the flows.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To clone Education Cloud flows: | Education Cloud Full Access |

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **Admissions: Link Application Recommender to Survey Subject**.
3. Click **Save As New Flow**.
4. Enter a label, API name, and an optional description for your flow.
5. Save and activate your flow.
6. Similarly, make copies of the Admissions: Update Application Recommender and Recommendation with Survey Response and Admissions: Update IAT Status According to Recommendation flows.