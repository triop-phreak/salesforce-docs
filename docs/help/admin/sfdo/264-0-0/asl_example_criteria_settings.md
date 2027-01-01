---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d86d99838a8c0bf99ff8209646b79cdd22a40ccc16e03dd58c9d6624f59ffbd7
title: Example Criteria Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/asl_example_criteria_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.asl_example_criteria_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3245cfe1044034de83518cc81682927eff7ed4974387ab1adf1dd37b4ee444f6
description: Review an example of criteria settings to generate transaction journal records only for certain types of fees.
products:
  - Education
  - Cross Cloud
release: "264"
---
# Example Criteria Settings

Review an example of criteria settings to generate transaction journal records only for certain types of fees.

You want to generate transaction journal records only for unpaid applicant fees that are due by December 31, 2023. You represent this information with these fields on the primary object:

- Applicant Fees checkbox
- Paid checkbox
- Due Date field

Configure criteria settings as follows:

- All Conditions Are Met (AND)
- Condition 1:
    - Resource: Applicant Fees
    - Operator: Equals
    - Value: True
- Condition 2:
    - Resource: Paid
    - Operator: Equals
    - Value: False
- Condition 3:
    - Resource: Due date
    - Operator: Less Than
    - Value: Dec 31, 2023