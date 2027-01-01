---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e51628d2bd1a045a09ba48072616255f649f0259777fd1104f5c2b4363c943ed
title: Set Up Secondary Research Validation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/airr_set_up_secondary_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.airr_set_up_secondary_validation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d671cece71c0a6ab5049c629293719db9bace203e9617553f592951892754e6
description: Add secondary research data validation to a Contact or Lead configuration so that AI Relationship Research checks employer information and flags discrepancies on the AI Relationship Research graph.
products:
  - Cross Cloud
release: "264"
---
# Set Up Secondary Research Validation

Add secondary research data validation to a Contact or Lead configuration so that AI Relationship Research checks employer information and flags discrepancies on the AI Relationship Research graph.

 
| Permission | Required for |
| --- | --- |
| AI Relationship Research Admin | Access and complete setup flows |

You enable validation while you create or edit a configuration. For the full configuration flow, see [Configure AI Relationship Research](https://help.salesforce.com/s/articleView?id=xcloud.airr_configure.htm&release=264.0.0&type=5 "Configure AI Relationship Research by selecting the Salesforce objects to research, the data sources to use, and the relationship types to prioritize."). For an overview of validation, see [Secondary Research Data Validation for Leads and Contacts](https://help.salesforce.com/s/articleView?id=xcloud.airr_secondary_research_validation.htm&release=264.0.0&type=5 "Secondary research data validation checks the employer information on your Contact and Lead records against the employer that AI Relationship Research discovers through research, and flags any discrepancy so that users can keep the current value or apply the discovered one.").

1. From Setup, in the Quick Find box, enter AI Relationship Research, then select **AI Relationship Research Setup**.
2. On the setup landing page, click **New AI Relationship Research Configuration** or edit an existing configuration.
3. Select the configuration type **AI Relationship Research Setup with Secondary Validation**.
4. Enter a configuration label, description, and then click **Save and Continue**.
5. Select **Lead** or **Contact** as the research anchor object.
6. Select data sources.
7. Prioritize relationship types.
8. Configure secondary research data validation.
    1. Click **Set Up**.
    2. Turn on **Secondary Research Validation**.
    3. Turn on **Employer Verification**.
    4. Click **Save and Continue**.
9. Activate the configuration.

Each time research runs for a Contact or Lead record, AI Relationship Research validates the employer information. When the current employer doesn't match the discovered employer, a warning icon appears on the affected AI Relationship Research graph node.