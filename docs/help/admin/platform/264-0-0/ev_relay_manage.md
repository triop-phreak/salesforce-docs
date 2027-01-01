---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0862676c6839cbc46d6287dd19808bb060e26cd9f017831a8bd13c735ff1eb1c
title: Event Relay Statuses and Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ev_relay_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ev_relay_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08af449c4e94bae3d12aca0fb77d58a8878ae4e3a413a20bd02331cfe7dfab94
description: Check out information about event relay statuses and the error recovery option.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Event Relay Statuses and Options

Check out information about event relay statuses and the error recovery option.

- **[Event Relay Execution Statuses](https://help.salesforce.com/s/articleView?id=platform.ev_relay_status.htm&release=264.0.0&type=5)**  
    You can run, pause, or stop the execution of an event relay. After you change the execution state, it can take several minutes for the new state to take effect. During this time, the event relay displays a transitional status in the UI. After the state change completes, the final status appears.
- **[Edit an Event Relay and Change Its Status](https://help.salesforce.com/s/articleView?id=platform.ev_relay_edit_options.htm&release=264.0.0&type=5)**  
    You can edit an event relay to change its status, label, and the error recovery option.
- **[Error Recovery Options](https://help.salesforce.com/s/articleView?id=platform.ev_relay_error_recovery.htm&release=264.0.0&type=5)**  
    If transient errors occur, such as connectivity issues or errors in the event relay configurations, event relay resumes automatically after the connectivity issues are resolved or the configurations are fixed. The event relay attempts to resume sending events from the event bus from where it left off. In rare occasions, if it can't resume after the last relayed event, it uses the error recovery option to determine where to resume from.
- **[Monitoring Event Relays Using SOQL Queries](https://help.salesforce.com/s/articleView?id=platform.ev_relay_soql_queries.htm&release=264.0.0&type=5)**  
    You can perform a SOQL query on the EventRelayFeedback Salesforce object to get information about an event relay, including its status, the date and time of the last relayed event, and any error message. The information contained in EventRelayFeedback is available in Setup, on the Event Relays page.