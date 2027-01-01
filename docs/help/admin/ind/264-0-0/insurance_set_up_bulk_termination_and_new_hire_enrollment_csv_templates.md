---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e80b46372d997c7781a8eae982f1d2503218ab6a6580d79b72b55ef1327096a
title: Set Up the Bulk Termination CSV Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_up_bulk_termination_and_new_hire_enrollment_csv_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_bulk_termination_and_new_hire_enrollment_csv_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a898885c551e0e2cc847760a40e1872e65cee132835b6fe3fe1f808f0658be35
description: The template stores details required for the bulk termination process.
products:
  - Insurance
release: "264"
---
# Set Up the Bulk Termination CSV Template

The template stores details required for the bulk termination process.

1. From Setup, in the Quick Find box, enter Static Resources, and then select **Static Resources**.
2. Click **New**.
3. Enter a name for the bulk termination CSV template.
4. Click **Browse** and then find and select a bulk termination CSV template.
    
    ![Selection of Bulk Terminate CSV Template in the Static Resource Dialog.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/s-t/static_resoucrce_bulk.png)
5. Click **Save**.
6. On a group Account page, from the Setup menu, click ​**Edit Page​**. In the Lightning App Builder, select the Mid-Term Adjustments LWC. Specify the static resource name in the **Bulk Termination CSV Template** field.
    
    ![Account Page with the static resource name specified in the Bulk Termination CSV Template field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/m-n/tasks_in_progress_nh.png)
7. To use the Person Account flow for enrollment, select **Person Account Enabled**.
8. Click **Save.**