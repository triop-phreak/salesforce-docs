---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5731009a174d71dc6834069caf99aec15d02e32cbcafc91ec6d0a02420d076dc
title: Add Validation to a Lead or Contact Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/airr_add_validation_to_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.airr_add_validation_to_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1697f694ffe9bde6bf194a443170d8c1d9a1f1f3f4f5c8998b169d2b380fba5a
description: Attach a validation-enabled research configuration to a Lead or Contact record page so that the relationship graph flags employer discrepancies for your users.
products:
  - Cross Cloud
release: "264"
---
# Add Validation to a Lead or Contact Record Page

Attach a validation-enabled research configuration to a Lead or Contact record page so that the relationship graph flags employer discrepancies for your users.

 
| Permission | Required for |
| --- | --- |
| AI Relationship Research User | Edit Lightning Record Pages |

Enable Employer Verification on the configuration before you add it to a record page. See [Set Up Secondary Research Validation](https://help.salesforce.com/s/articleView?id=xcloud.airr_set_up_secondary_validation.htm&release=264.0.0&type=5 "Add secondary research data validation to a Contact or Lead configuration so that AI Relationship Research checks employer information and flags discrepancies on the AI Relationship Research graph.").

1. From Setup, in the Quick Find box, enter Lightning App Builder, then select **Lightning App Builder**.
2. Select the Lead or Contact Lightning Record Page that you want to edit, then select **Edit Page**.
3. If the **AI Relationship Research** component isn't already on the page, search for it in the component panel and drag it to the position on the page where you want it to appear.
4. Select the **AI Relationship Research** component. Then, in the component properties panel, from the **Configuration Name** list, select the configuration that has Employer Verification enabled.
5. Click **Save**, then click **Activate** if the page isn't already active.

After you save the page and refresh the relationship graph, the discrepancies that Employer Verification detects appear as warning icons on the graph. To resolve a flagged discrepancy, see [Review and Resolve an Employment Discrepancy](https://help.salesforce.com/s/articleView?id=xcloud.airr_review_resolve_discrepancy.htm&release=264.0.0&type=5 "Resolve an employment discrepancy from the AI Relationship Research graph by keeping the CRM value or confirming the researched value.").