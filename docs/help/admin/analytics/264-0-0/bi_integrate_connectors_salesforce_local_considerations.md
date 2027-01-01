---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e76e08c1b348f738d497af4187f911f34b535913464269d525088b50c74c7f09
title: Salesforce Connector for Local Salesforce Data Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_connectors_salesforce_local_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_salesforce_local_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24e76c045e98f34312e36a24bc3f4849c0a4403e71d63228da50768f5290ac3e
description: Keep these behaviors in mind when working with the Salesforce Connector.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Salesforce Connector for Local Salesforce Data Considerations

Keep these behaviors in mind when working with the Salesforce Connector.

You can save up to 10 Salesforce local connections.

- Maximum number of characters in a field is 32,000.
- Maximum number of concurrent data sync runs is 3.
- You can sync data from up to 100 objects in CRM Analytics. This total includes local and external objects.
- Connected object names must start with a letter and contain only letters, digits, or underscores. Object names can’t end with an underscore.
- Only field names with combinations of alphanumeric, dot, underscore, or dash characters are supported. If a connector includes field names that contain other characters, such as spaces or brackets, the sync fails.
- Queries that take longer than 10 minutes to return initial data to CRM Analytics causes a “timeout exceeded” error message. The best practice in this situation is to simplify or segment your queries.