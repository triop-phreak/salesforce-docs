---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc5e1ffdfc69e5049f96c3bef8c4755c51c452a44915a1d2f38fee1d0581e4c2
title: "OM Plus: Send Details to Sumo Logic if OM Plus is Not Operational"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_om_plussend_details_to_sumo_logic_if_om_plus_is_not_operational_239889.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_om_plussend_details_to_sumo_logic_if_om_plus_is_not_operational_239889.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec35b094d4e9ccd815c46d3b1210c2254fa8438d21bd60057edd2c33610adb66
description: You can have OM Plus send automatic alerts to Sumo Logic whenever OM Plus changes from operational to any other state. The alerts include information about what caused the downtime.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# OM Plus: Send Details to Sumo Logic if OM Plus is Not Operational

You can have OM Plus send automatic alerts to Sumo Logic whenever OM Plus changes from operational to any other state. The alerts include information about what caused the downtime.

To set up these alerts, submit a ticket to Salesforce Customer Support. They will handle most of the configuration, but there are two things that you'll need to do on your end:

- Activate the NotifySumoLogic event listener. [Activate the NotifySumoLogic Event Listener for OM Plus](https://help.salesforce.com/s/articleView?id=ind.comms_t_activate_the_notifysumologic_event_listener_for_om_plus_239907.htm&release=264.0.0&type=5 "To activate the NotifySumoLogic event listener, check the Is Active option for NotifySumoLogic on the XOM Event Listeners page.")
- Once you have received a web hook URL from Salesforce Customer Support, set up a named credential with the name `OMPMSumoLogicStatusLog` and connect it to that URL. [Set Up a Sumo Logic Named Credential for OM Plus](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_up_a_sumo_logic_named_credential_for_om_plus_239953.htm&release=264.0.0&type=5 "The last thing to do in the process of Sumo Logic integration is to set up a new named credential using the URL that you get from Cloud Engineering.")

- **[Example of Alerts](https://help.salesforce.com/s/articleView?id=ind.comms_t_example_of_alerts_239901.htm&release=264.0.0&type=5)**  
    Here is a sample of the kinds of alerts that are sent to Sumo Logic.
- **[Activate the NotifySumoLogic Event Listener for OM Plus](https://help.salesforce.com/s/articleView?id=ind.comms_t_activate_the_notifysumologic_event_listener_for_om_plus_239907.htm&release=264.0.0&type=5)**  
    To activate the NotifySumoLogic event listener, check the Is Active option for NotifySumoLogic on the XOM Event Listeners page.
- **[Set Up a Sumo Logic Named Credential for OM Plus](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_up_a_sumo_logic_named_credential_for_om_plus_239953.htm&release=264.0.0&type=5)**  
    The last thing to do in the process of Sumo Logic integration is to set up a new named credential using the URL that you get from Cloud Engineering.