---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b01ec8d7081362c21d6f519baa91e4a3543d4aca9b06b9a4b942f3ddc0a2312e
title: Troubleshooting Experiment Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_exp_analytics_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cadce18588b21e9e1c47e346692ef3b02f1f13e9d82ed6aa1365383f007cbdaa
description: Use the information in this section to supplement any experiment analytics errors.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Troubleshooting Experiment Analytics

Use the information in this section to supplement any experiment analytics errors.

 
| Issue | Resolution |
| --- | --- |
| No data or metrics appear for the experiment | Make sure to allow ‌enough time for an experiment to provide results. Experiments require up to 24 hours from the time they start to process data and display analytics. If this issue persists, check the experiment setup. Make sure that any required data lake objects for experimentation are added and properly mapped for the data space. |

#### See Also

- [View Experiment Analytics](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_view.htm&release=264.0.0&type=5 "Use the Analytics tab to control an experiment and view summary and detailed results in tables. Use the Data Visualization tab to compare variations against the control cohort in charts and summary cards, and see whether the experiment has a clear winner.")