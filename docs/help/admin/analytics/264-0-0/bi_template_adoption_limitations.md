---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b4bf5319f4aa063902c6f692bcbe166ba6886137df0e9bab37cdf0d28683955
title: Adoption Analytics App Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_adoption_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_adoption_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb9b702569302770641a79091eeefba8328b5efd0663176803c9de85e1e7ee70
description: Keep these considerations in mind when using the Adoption Analytics app template.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Adoption Analytics App Considerations

Keep these considerations in mind when using the Adoption Analytics app template.

- Datasets created for the app count against row limits for your CRM Analytics license.
- Only CRM Analytics logs are included. To include Salesforce logs, use Event Monitoring.
- The first time you use Adoption Analytics, it can take 24 hours for data to be collected in the event logs and logs data to register in the app’s datasets and dashboard.
- Salesforce stores event log data for 30 days.
- CRM Analytics stores event log data in a dataset for up to 365 days, which counts against your license’s row limit.