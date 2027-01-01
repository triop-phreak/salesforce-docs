---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edba36c26d5ee630a7181297f881ddf014ac298daa083ba4fb825f46c6611e12
title: Record Alerts for Insurance Property & Casualty
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_record_alerts_for_insurance_property_casualty_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_record_alerts_for_insurance_property_casualty_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ed98b23c7eeadc15c85904bb203be36c81cca9bda9eb3bf0cefd91c9923088b
description: Alert your agents to changes in client records that require action. Using Record Alerts, agents can scan records for notifications that show information from your core banking system or from alerts that are stored in Salesforce.
products:
  - Insurance
release: "264"
---
# Record Alerts for Insurance Property & Casualty

Alert your agents to changes in client records that require action. Using Record Alerts, agents can scan records for notifications that show information from your core banking system or from alerts that are stored in Salesforce.

Record alerts help agents decide what needs attention now or soon. For example, if an agent sees a low balance alert on the financial account that funds withdrawals, the agent can notify the client to transfer funds and avoid overdrafts. Agents can snooze alerts for later and dismiss them.

Use hierarchical alert model to surface key child object alerts in the Client 360. The hierarchical alerts focuses on these features:

- Policy alerts aggregated at the Account level
- Policy alerts aggregated at the Person account level
- Aggregation messaging to help agents understand how many alerts were aggregated, on which account, and which category of alert they belong to
- Business API discerns the hierarchical relationship between these objects and allow display of alerts at multiple levels in the interaction console
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    Business API is specific to Financial Service Cloud use case of Person Account, Financial Account, and Financial Account Transactions.

Create custom severity values for record alerts. Group similar record alerts by creating record alert categories. With Business APIs, aggregate and show alerts for financial account transactions, financial accounts, and person accounts in a hierarchical view. To learn more about record alerts, see [Set Up Record Alerts](https://help.salesforce.com/s/articleview?id=ind.record_alerts_set_up.htm&type=5).

- **[What You Can Do With the Record Alerts?](https://help.salesforce.com/s/articleView?id=ind.insurance_what_you_can_do_with_the_record_alerts__omnistudio.htm&release=264.0.0&type=5)**  
    Property & Casualty application is customised to support these record alerts on Insurance Policy 360 console: